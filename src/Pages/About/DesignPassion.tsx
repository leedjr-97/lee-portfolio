import { Theme, Typography } from "@mui/material";

export default function DesignPassion({ theme }: { theme: Theme }) {
  return (
    <div
      style={{
        marginTop: "32px",
        marginBottom: "16px",
        backgroundColor: theme.palette.grey[200],
        borderRadius: "10px",
        padding: "16px",
      }}
    >
      <Typography
        variant={"h3"}
        style={{ textDecoration: "underline", marginBottom: "16px" }}
      >
        {"Passion in Design"}
      </Typography>

      <Typography variant={"h5"} style={{ marginLeft: "16px" }}>
        {`To me, design extends far beyond the interface. It's present in the decisions we make about architecture, accessibility, maintainability, and the experiences we create for the people who use and build our software.`}
      </Typography>

      <Typography variant={"h5"} style={{ marginLeft: "16px" }}>
        {`Throughout my years as a front-end engineer, I've learned that there's often a temptation to prioritize getting a feature out the door without considering its long-term implications. I've learned to slow down, ask questions, and look beyond the immediate requirements:`}
      </Typography>
      <ul>
        <li>
          <Typography variant={"h5"}>
            {
              "What's the motivation behind this feature? What problem are we actually trying to solve?"
            }
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {
              "Who will use it? What are their needs, expectations, and behaviors?"
            }
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {
              "What challenges might arise after implementation? How can we anticipate them?"
            }
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {
              "Who will maintain this code? How can I make their experience easier, whether they're a junior engineer, a senior engineer, or someone just joining the team?"
            }
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {"Does this solution align with our established design principles?"}
          </Typography>
        </li>
      </ul>
      <Typography variant={"h5"} style={{ marginLeft: "16px" }}>
        {`Asking these questions has fundamentally changed how I approach engineering. I've come to appreciate that good design rarely happens in isolation. It grows through collaboration, curiosity, and a willingness to challenge our own assumptions.`}
      </Typography>

      <Typography variant={"h5"} style={{ marginLeft: "16px" }}>
        {`I've had thought-provoking conversations with designers, learning from their expertise while offering new perspectives of my own. I've designed systems 
        from the ground up in Figma to explore and validate concepts, built component libraries to establish consistency across products, and 
        challenged myself to make my code more accessible and maintainable. I've participated in architectural discussions with engineers to rethink state 
        management and component organization, refactored legacy applications to improve readability, and collaborated with back-end engineers to build 
        better data structures and API integrations. I've also taken ownership of documentation to help bridge the gap between front-end and back-end development.`}
      </Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px", marginTop: "8px" }}
      >
        {`From geospatial services to data entry systems, from web applications to mobile experiences, and from bug fixes to architectural planning, I've been fortunate to work across a wide range of challenges. Each has taught me something new about the relationship between thoughtful design and good engineering.`}
      </Typography>

      <Typography
        variant={"h5"}
        fontWeight={"bold"}
        style={{ marginLeft: "16px", marginTop: "8px" }}
      >{`Every conversation, every collaboration, and every line of code is an opportunity to grow—not just as a software engineer, but as a designer, too.`}</Typography>
    </div>
  );
}

// Not only have the products I've worked on improved, as "Iron sharpens iron" (Proverbs 27:17), I believe the designers, engineers, and product managers I've worked with have grown just as much as I have.
/*
<div
      style={{
        marginTop: "32px",
        marginBottom: "16px",
        backgroundColor: theme.palette.grey[200],
        borderRadius: "10px",
        padding: "16px",
      }}
    >
      <Typography
        variant={"h3"}
        style={{ textDecoration: "underline", marginBottom: "16px" }}
      >
        {"Passion in Design"}
      </Typography>

      <Typography variant={"h5"} style={{ marginLeft: "16px" }}>
        {`In my years as a front end engineer, I've learned that good design goes a long way in both UI/UX and coding. There's always an underlying temptation to get a "quick feature" out without considering the impacts for users and engineers from a long-term perspective. So I've learned to slow down and ask more questions about the features I implement:`}
      </Typography>
      <ul>
        <li>
          <Typography variant={"h5"}>
            {"What's the motive behind this feature? Why is it so important?"}
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {
              "Who will use this feature? What are their needs? What are their tendencies?"
            }
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {
              "What kind of bugs will need to be addressed after my work is done?"
            }
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {
              "What kind of engineer will look at the code I write? A junior or senior engineer? A new hire?"
            }
          </Typography>
        </li>
        <li>
          <Typography variant={"h5"}>
            {"Can this feature fit within our established design principles?"}
          </Typography>
        </li>
      </ul>
      <Typography variant={"h5"} style={{ marginLeft: "16px" }}>
        {`Slowing down enough to have these conversations have opened my eyes to the importance of design beyond what a formal education has granted me.
         I've had refreshing debates with designers I've worked with to absorb their knowledge and offer them a new perspective. I've done the dirty worked and designed systems from the ground up in Figma to prove a concept. I've built component libraries to emphasize consistency between products. I've been challenged myself to make my code more accessible and innovative!
         I've had UML design sessions with engineers to work on state management and component organization. I've refactored the code of old products to improve their readability and state management. I've communicated with back end engineers to build properly structured API calls for data management, as well as adjusted back end code for new needs. I've lead in writing documentation for front and back end development.`}
      </Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px", marginTop: "8px" }}
      >
        {
          "From geospatial services to data entry systems, from web design to mobile design, from bug fixes to documentation, I've been blessed with many opportunities to grow beyond what I thought as I was capable of. Every conversation, every job, and every line of code is an opportunity to further grow as a software engineer and designer."
        }
      </Typography>
    </div>
*/
