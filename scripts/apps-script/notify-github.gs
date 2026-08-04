/**
 * Google Apps Script — RSVP form submission -> GitHub repository_dispatch
 *
 * Pings GitHub whenever someone submits the iNITTiate RSVP form, so the
 * "Sync Attendees from RSVP Sheet" workflow runs immediately instead of the
 * roster waiting for the next daily cron.
 *
 * This file is kept in the repo for version control only — Apps Script does
 * not read it from here. Paste its contents into the script editor bound to
 * the RSVP response sheet (Extensions -> Apps Script).
 *
 * SETUP (see README.md "Instant sync on form submission" for the full walkthrough)
 *   1. Project Settings -> Script Properties -> add  GITHUB_TOKEN = <fine-grained PAT>
 *      PAT scope: only the inittiate-2026-recal-hyd repo, permission "Contents: Read and write".
 *   2. Triggers -> Add Trigger -> function: onRsvpSubmit,
 *      event source: "From spreadsheet", event type: "On form submit".
 *      It must be this *installable* trigger — a simple onFormSubmit(e) is not
 *      allowed to make external network calls.
 */

const GITHUB_OWNER = 'jaiakash';
const GITHUB_REPO = 'inittiate-2026-recal-hyd';
const EVENT_TYPE = 'rsvp-submitted';

function onRsvpSubmit(e) {
  const token = PropertiesService.getScriptProperties().getProperty('GITHUB_TOKEN');
  if (!token) {
    throw new Error('Script property GITHUB_TOKEN is not set — see setup notes above.');
  }

  const response = UrlFetchApp.fetch(
    'https://api.github.com/repos/' + GITHUB_OWNER + '/' + GITHUB_REPO + '/dispatches',
    {
      method: 'post',
      contentType: 'application/json',
      headers: {
        Authorization: 'Bearer ' + token,
        Accept: 'application/vnd.github+json',
        'X-GitHub-Api-Version': '2022-11-28',
      },
      payload: JSON.stringify({ event_type: EVENT_TYPE }),
      // Inspect the status ourselves so a failure is logged with GitHub's
      // reason rather than surfacing as an opaque Apps Script exception.
      muteHttpExceptions: true,
    }
  );

  const status = response.getResponseCode();
  if (status === 204) {
    console.log('Dispatched "' + EVENT_TYPE + '" to ' + GITHUB_OWNER + '/' + GITHUB_REPO);
    return;
  }

  // 401 = token expired or revoked, 403 = missing Contents:write, 404 = wrong
  // repo name or the token cannot see this repo.
  //
  // Throw rather than just logging: the trigger's "Notify me immediately"
  // setting only emails on a *failed* execution, and a swallowed error would
  // make an expired token invisible — new RSVPs would quietly fall back to
  // appearing once a day instead of within minutes. This runs after the
  // response is already recorded in the sheet, so failing here never affects
  // the person registering, and the daily cron still backstops the roster.
  throw new Error(
    'GitHub dispatch failed: HTTP ' + status + ' — ' + response.getContentText()
  );
}

/**
 * Run this once from the editor to verify the token and permissions before
 * relying on the trigger. A successful run shows the log line above and starts
 * a real sync — harmless, since the workflow no-ops when nothing changed.
 */
function testDispatch() {
  onRsvpSubmit(null);
}
