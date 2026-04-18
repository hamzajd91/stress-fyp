import React from "react";
import UserCard from "./UserCard";

const Characteristics = () => {
  const users = [
    {
      title: "Regular Users / End Users",
      desc: "Individuals spend most of their time using laptops or smartphones. possess basic computer or mobile skills. May get digital exhaustion, eye pressure, or stress unconsciously. I wish to have simple instructions, notifications, and simplified analytics. Like a clean interface and minimum number of buttons with easy navigation.",
    },
    {
      title: "Students",
      desc: "Spend a lot of time studying particularly when dealing with an exam or a project. Regularly experience psychological stress, insomnia and sleep disorders. Should be reminded of the importance of taking breaks and healthy habits.",
    },
    {
      title: "Professionals / Office Workers",
      desc: "Spend a long time in front of the screens (IT workers, designers, managers, etc.). Feel stressed when there is a deadline, at a meeting or when multi-tasking. They should have minor reminders to take breaks, hydrate, and slow down on their job.",
    },
    {
      title: "Freelancers & Remote Workers",
      desc: "Control their schedules which are usually irrational. May does not take breaks or have routine habits. Favor instruments that do not press on them to adopt healthy habits.",
    },
    {
      title: "System Administrator",
      desc: "Technical user: Performance and settings of the systems. Checks that the camera permissions, detection modules and database operations are correct. Finds solutions to problems and ensures the integrity of data.",
    },
  ];

  return (
    <section className="users">
      <h2>Users and Characteristics</h2>

      <div className="user-types">
        {users.map((user, index) => {
          return <UserCard key={index} title={user.title} desc={user.desc} />;
        })}
      </div>
    </section>
  );
};

export default Characteristics;
