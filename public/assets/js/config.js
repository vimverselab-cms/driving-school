/* config.js: the only file you need to edit for business settings. */
'use strict';
const CONFIG = {
  brandName: "Steerwell Driving School",
  tagline: "Learn once, drive safely",
  refPrefix: "DS",
  whatsappNumber: "8801817807594",        // international format, no + or spaces
  whatsappHello: "Assalamu alaikum, I want to learn to drive",
  currency: "৳",
  contact: { phone: "01817807594", email: "hello@steerwell.example", address: "House 18, Road 7, Dhanmondi, Dhaka 1205", hours: "Every day, 7:00–20:00" },
  booking: { maxAdvanceDays: 7, rescheduleHours: 24, minAge: 16, adultAge: 18 },
  weekend: [5, 6],                         // 0 = Sunday, 5 = Friday, 6 = Saturday
  storageKeys: { booking: "ds.booking.v1", student: "ds.student.v1", history: "ds.history.v1", tip: "ds.tip.v1", theme: "ds.theme.v1" }
};
