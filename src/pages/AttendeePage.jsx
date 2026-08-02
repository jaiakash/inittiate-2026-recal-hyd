import React, { useState } from 'react';
import Attendees from '../components/Attendees.jsx';
import AttendeeModal from '../components/AttendeeModal.jsx';

export default function AttendeePage() {
  const [selectedAttendee, setSelectedAttendee] = useState(null);

  return (
    <>
      <Attendees onSelectAttendee={(item) => setSelectedAttendee(item)} />

      {selectedAttendee && (
        <AttendeeModal
          attendee={selectedAttendee}
          onClose={() => setSelectedAttendee(null)}
        />
      )}
    </>
  );
}
