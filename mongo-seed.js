// mongo-seed.js
const mongoose = require('mongoose');
const Task = require('./models/Task');
require('dotenv').config();

const seedTasks = async () => {
  await mongoose.connect(process.env.MONGO_URI);

  await Task.deleteMany(); // optional: clears old data

  await Task.insertMany([
    { title: 'Finish Assignment', description: 'Complete the COMP2068 task module', status: 'In Progress', dueDate: new Date() },
    { title: 'Meeting with Team', description: 'Discuss corporate goals', status: 'Pending', dueDate: new Date() },
  ]);

  console.log('✅ Sample tasks added');
  mongoose.disconnect();
};

seedTasks();
