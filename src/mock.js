import axios from "axios";
import MockAdapter from "axios-mock-adapter";
import { v4 as uuidv4 } from "uuid";

const mock = new MockAdapter(axios, { delayResponse: 500 });

let users = [
  {
    id: uuidv4(),
    firstName: "Asha",
    lastName: "Verma",
    email: "asha.verma@example.com",
    phone: "9876543210",
    dob: "1993-04-12",
    address: "123 MG Road, Mumbai",
    education: [
      {
        id: uuidv4(),
        school: "IIT Delhi",
        degree: "B.Tech",
        fieldOfStudy: "Computer Science",
        startMonth: "July",
        startYear: "2010",
        endMonth: "May",
        endYear: "2014",
        grade: "8.6",
        activities: "Coding Club",
        description: "Studied algorithms and systems.",
        skills: ["C++", "Algorithms"],
        media: ["degree.pdf"],
      },
      {
        id: uuidv4(),
        school: "IIT Delhi",
        degree: "M.Tech",
        fieldOfStudy: "Computer Science",
        startMonth: "July",
        startYear: "2014",
        endMonth: "May",
        endYear: "2016",
        grade: "8.6",
        activities: "Coding Club",
        description: "Studied algorithms and systems.",
        skills: ["C++", "Algorithms", "DSc"],
        media: ["degree.pdf"],
      },
    ],
    experience: [
      {
        id: uuidv4(),
        title: "Senior Frontend Engineer",
        employmentType: "Full-time",
        company: "Innotech",
        isCurrent: true,
        startMonth: "June",
        startYear: "2020",
        endMonth: "",
        endYear: "",
        location: "Bengaluru, India",
        locationType: "Hybrid",
        description: "Working on UI platform",
        profileHeadline: "Frontend lead",
        jobSource: "LinkedIn",
        skills: ["React", "TypeScript"],
        media: [],
      },
    ],
  },
];

// ✅ GET all users
mock.onGet("/api/users").reply(200, { users });

// ✅ GET user by ID
mock.onGet(/\/api\/users\/\w+/).reply((config) => {
  const id = config.url.split("/").pop();
  const user = users.find((u) => u.id === id);
  return user ? [200, user] : [404];
});

// ✅ CREATE user
mock.onPost("/api/users").reply((config) => {
  const data = JSON.parse(config.data);
  const newUser = { ...data, id: uuidv4() };
  users.push(newUser);
  return [201, newUser];
});

// ✅ UPDATE user
mock.onPut(/\/api\/users\/\w+/).reply((config) => {
  const id = config.url.split("/").pop();
  const data = JSON.parse(config.data);
  const index = users.findIndex((u) => u.id === id);
  if (index === -1) return [404];
  users[index] = { ...users[index], ...data };
  return [200, users[index]];
});

// ✅ DELETE user
mock.onDelete(/\/api\/users\/\w+/).reply((config) => {
  const id = config.url.split("/").pop();
  users = users.filter((u) => u.id !== id);
  return [204];
});

export default mock;
