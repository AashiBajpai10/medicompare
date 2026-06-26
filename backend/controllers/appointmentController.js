const Appointment = require("../models/appointment");

const bookAppointment = async (req, res) => {
  try {
    const { hospital, service, date, timeSlot } = req.body;

    const appointment = await Appointment.create({
      user: req.user.id,
      hospital,
      service,
      date,
      timeSlot,
    });

    res.status(201).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user.id })
      .populate("hospital", "name address city")
      .sort({ date: 1 });

    res.status(200).json(appointments);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({ message: "Appointment not found" });
    }

    if (appointment.user.toString() !== req.user.id) {
      return res.status(401).json({ message: "Not authorized" });
    }

    appointment.status = "cancelled";
    await appointment.save();

    res.status(200).json(appointment);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { bookAppointment, getMyAppointments, cancelAppointment };