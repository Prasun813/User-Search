import { useState } from "react";
import "./Users.css";

const Users = () => {
  const user = [
    {
      name: "Alice Johnson",
      age: 28,
      profession: "Software Engineer",
      gender: "Female",
      location: "San Francisco, CA",
      image:
        "https://images.unsplash.com/photo-1622396636133-ba43f812bc35?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Bob Smith",
      age: 34,
      profession: "Teacher",
      gender: "Male",
      location: "Austin, TX",
      image:
        "https://images.unsplash.com/photo-1531891570158-e71b35a485bc?q=80&w=764&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Clara Martinez",
      age: 45,
      profession: "Doctor",
      gender: "Female",
      location: "New York, NY",
      image:
        "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "David Lee",
      age: 19,
      profession: "Student",
      gender: "Male",
      location: "Chicago, IL",
      image:
        "https://images.unsplash.com/photo-1580063914280-a88d4de860bd?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
    {
      name: "Emma Brown",
      age: 30,
      profession: "Graphic Designer",
      gender: "Female",
      location: "Seattle, WA",
      image:
        "https://plus.unsplash.com/premium_photo-1668485967898-f8b450c821df?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
    },
  ];
  const [input, setInput] = useState(user);
  const [search, setSearch] = useState("");

  const HandleSearch = (e) => {
    const display = e.target.value;
    setSearch(display);

    const update = user.filter(
      (elem) =>
        elem.name.toLowerCase().includes(display) ||
        elem.gender.toLowerCase().includes(display.toLowerCase())
    );
    setInput(update);
  };

  return (
    <>
      <section>
        <div className="container">
          <div className="box">
            <h4>Usersearch</h4>
            <div className="inputSearch">
              <input
                type="text"
                value={search}
                placeholder="Enter your user name..."
                className="form-control"
                onChange={HandleSearch}
              />
            </div>
            <div className="secondcontent">
              <div className="content">
                {input.map((e, ix) => {
                  return (
                    <div className="card">
                      <img src={e.image} className="card-img-top" alt="..." />
                      <div className="card-body">
                        <h5 className="card-title" key={ix.age}>
                          {e.name}
                        </h5>
                        <p className="card-text">{e.profession}</p>
                      </div>
                      <ul className="list-group list-group-flush">
                        <li className="list-group-item">{e.age}</li>
                        <li className="list-group-item">{e.gender}</li>
                        <li className="list-group-item">{e.location}</li>
                      </ul>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Users;
