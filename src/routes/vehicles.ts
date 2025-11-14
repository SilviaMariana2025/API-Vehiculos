import { Router } from "express";

const router = Router();


let vehicles = [
  { id: 1, brand: "Toyota", model: "Hilux", year: 2020, available: true },
  { id: 2, brand: "Chevrolet", model: "Spark", year: 2018, available: false }
];


router.get("/vehicles", (req, res) => {
  res.json(vehicles);
});

router.get("/available-vehicles", (req, res) => {
  const available = vehicles.filter(v => v.available);
  res.json(available);
});

router.post("/vehicles", (req, res) => {
  const { brand, model, year } = req.body;

  if (!brand || !model || !year) {
    return res.status(400).json({ message: "Datos incompletos" });
  }

  const newVehicle = {
    id: vehicles.length ? vehicles[vehicles.length - 1].id + 1 : 1,
    brand,
    model,
    year,
    available: true
  };

  vehicles.push(newVehicle);

  res.json({ message: "Vehicle added successfully", vehicle: newVehicle });
});


router.put("/vehicles", (req, res) => {
  const { id, brand, model, year, available } = req.body;

  if (!id) return res.status(400).json({ message: "id es obligatorio" });

  const index = vehicles.findIndex(v => v.id === id);

  const updatedVehicle = { id, brand, model, year, available };

  if (index === -1) {
    vehicles.push(updatedVehicle);
    return res.json({ message: "Vehicle added successfully" });
  }

  vehicles[index] = updatedVehicle;

  res.json({ message: "Vehicle updated successfully" });
});


router.patch("/vehicles", (req, res) => {
  const { id, ...updates } = req.body;

  if (!id) return res.status(400).json({ message: "id es obligatorio" });

  const vehicle = vehicles.find(v => v.id === id);
  if (!vehicle) return res.status(404).json({ message: "Vehicle not found" });

  Object.assign(vehicle, updates);

  res.json({ message: "Vehicle partially updated", vehicle });
});


router.delete("/vehicles", (req, res) => {
  const { id } = req.body;

  if (!id) {
    return res.status(400).json({ message: "id es obligatorio" });
  }

  const index = vehicles.findIndex(v => v.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Vehicle not found" });
  }

  vehicles.splice(index, 1);
  res.json({ message: "Vehicle deleted successfully" });
});

export default router;
