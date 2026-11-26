import express from 'express';
const app = express.Router();
import {getcredit ,getCourseById , postcredit} from '../controllers/course.controller.js';

//app.get("/", getAllCourses);
//app.post("/", createCourses);
//app.delete("/1", deleteCourses);
app.get("/:courese", getcredit);

app.get("/courese/:id", getCourseById);


app.post("/courese", postcredit);
export default app;