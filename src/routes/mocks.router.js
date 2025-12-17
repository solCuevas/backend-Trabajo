import { Router } from "express";
import { generateMockUsers } from "../utils/mockingUsers.js";
import { generateMockPets } from "../utils/mockingPets.js";
import UserModel from "../models/user.model.js";
import PetModel from "../models/pet.model.js";

const router = Router();


router.get("/mockingpets", (req, res) => {
  const pets = generateMockPets(100);
  res.json({ status: "success", payload: pets });
});


router.get("/mockingusers", async (req, res) => {
  const users = await generateMockUsers(50);
  res.json({ status: "success", payload: users });
});


router.post("/generateData", async (req, res) => {
  const { users = 0, pets = 0 } = req.body;

  const mockUsers = await generateMockUsers(users);
  const mockPets = generateMockPets(pets);

  await UserModel.insertMany(mockUsers);
  await PetModel.insertMany(mockPets);

  res.json({
    status: "success",
    message: "Datos generados e insertados correctamente",
    usersInserted: users,
    petsInserted: pets
  });
});

export default router;
