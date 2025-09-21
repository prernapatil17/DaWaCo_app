import { useState, useEffect } from "react";

export default function MedicineReminder() {
  const [time, setTime] = useState(""); // reminder time (HH:MM)
  const [medicine, setMedicine] = useState("");
  const [reminders, setReminders] = useState([]);

  // Ask notification permission on load
  useEffect(() => {
  if ("Notification" in window) {
    Notification.requestPermission().then((perm) => {
      console.log("Notification permission:", perm);
    });
  }
}, []);

  // Function to play sound
  const playSound = () => {
    const audio = new Audio("/reminder-sound.mp3"); // put mp3 in public/
    audio.play();
  };

  // Function to show notification
  const showNotification = (med) => {
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("💊 Medicine Reminder", {
        body: `Time to take your ${med}`,
        icon: "/medicine-icon.png", // optional icon
      });
    }
  };

  // Check reminders every minute
  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const current = now.toTimeString().slice(0, 5); // HH:MM
      reminders.forEach((r) => {
        if (r.time === current && !r.taken) {
          showNotification(r.medicine);
          playSound();
        }
      });
    }, 60000); // check every 60s

    return () => clearInterval(interval);
  }, [reminders]);

  // Add reminder
  const addReminder = () => {
    if (!time || !medicine) return;
    setReminders([...reminders, { time, medicine, taken: false }]);
    setTime("");
    setMedicine("");
  };

  // Mark as taken
  const markAsTaken = (index) => {
    const updated = [...reminders];
    updated[index].taken = true;
    setReminders(updated);
  };

  return (
    <section className="p-6 bg-blue-50 min-h-screen flex flex-col items-center">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">💊 Medicine Reminder</h1>

      {/* Form */}
      <div className="w-full max-w-md bg-white p-6 rounded-2xl shadow-md space-y-4">
        <input
          type="text"
          placeholder="Medicine Name"
          value={medicine}
          onChange={(e) => setMedicine(e.target.value)}
          className="w-full p-3 border rounded-md"
        />
        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          className="w-full p-3 border rounded-md"
        />
        <button
          onClick={addReminder}
          className="w-full py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700"
        >
          Add Reminder
        </button>
      </div>

      {/* Reminder List */}
      <div className="mt-6 w-full max-w-md">
        {reminders.length === 0 ? (
          <p className="text-gray-500 text-center">No reminders yet</p>
        ) : (
          reminders.map((r, i) => (
            <div
              key={i}
              className="flex justify-between items-center bg-white p-4 rounded-lg shadow mb-2"
            >
              <div>
                <p className="font-semibold text-gray-800">{r.medicine}</p>
                <p className="text-gray-600">{r.time}</p>
              </div>
              {!r.taken ? (
                <button
                  onClick={() => markAsTaken(i)}
                  className="px-3 py-1 bg-green-600 text-white rounded-md"
                >
                  Mark Taken
                </button>
              ) : (
                <span className="text-green-600 font-medium">✔ Taken</span>
              )}
            </div>
          ))
        )}
      </div>
    </section>
  );
}
