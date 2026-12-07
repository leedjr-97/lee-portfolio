import { Theme, Typography } from "@mui/material";

export default function GrowthInFullStack({ theme }: { theme: Theme }) {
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
        {"Growing Beyond the Interface"}
      </Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px", marginBottom: "16px" }}
      >
        {`For much of my career, my experience has been rooted in front-end development. Over the past year at Modii, however, I've made a conscious effort to expand beyond the interface and explore the engineering that brings an application together.`}
      </Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px", marginBottom: "16px" }}
      >{`I've found myself increasingly involved in back-end development, from working with API endpoints and database management to understanding how services, databases, and application architecture interact. What initially began as an opportunity to contribute outside my usual responsibilities has grown into a genuine interest in understanding the full lifecycle of software development.`}</Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px", marginBottom: "16px" }}
      >{`For example, at Modii, I was tasked with building the Events Module from the ground up. One of my first responsibilities was rethinking the existing event lifecycle, replacing a legacy implementation of "draft" and "published" events with a simpler "active" and "inactive" model. This involved consolidating several database tables, migrating legacy data, and designing new tables to support a templating system for easily reusing previously created events. It was an involved undertaking that required several iterations, architectural revisions, and guidance from more experienced engineers. I certainly didn't arrive at the perfect solution on my first attempt, but the process taught me invaluable lessons about data modeling, database migrations, and managing CRUD operations at scale.`}</Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px", marginBottom: "16px" }}
      >{`I'm still learning, and that's part of what makes this journey exciting. Working in unfamiliar areas has challenged me to reconsider assumptions, ask better questions, and become more intentional about the technical decisions I make. I've gained a greater appreciation for concerns that aren't always visible from the front end, including data integrity, security, application architecture, and the maintainability of back-end systems.`}</Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px", marginBottom: "16px" }}
      >{`I don't see full-stack development as simply knowing how to work with more technologies. I see it as developing the ability to understand problems from multiple perspectives and make better decisions across an entire application.`}</Typography>

      <Typography
        variant={"h5"}
        style={{ marginLeft: "16px" }}
      >{`There's still plenty to learn, but I'm excited to keep pushing beyond my comfort zone and becoming a more well-rounded software engineer.`}</Typography>
    </div>
  );
}
