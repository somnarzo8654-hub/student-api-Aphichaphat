//export const getAllCourses = (req, res) => {
//  res.send("Get all Courses");
//}

//export const createCourses = (req, res) => {
//  res.send("Create Courses");
//}

//export const deleteCourses = (req, res) => {
//  res.send("Delete Courses");
//}

export const getcredit = (req, res) => {
  const credit = req.query.credit;
  res.send(`credit: ${credit}`)
  
}

export const getCourseById = (req, res) => {
  const clases = [
    {id: 1, name: "Thai", credit: "1"}
    
  ];
 res.status(200).json({
    status: 200,
    message: "complete",
    data: clases
  })
  
};

export const postcredit = (req, res) =>{
  const { name, credit } =req.body;
  res.status(201).json({
        status: 201,
        message: "complete",
        date:{
            name,
            credit
        }

    });

}