export const illustrativeCaseStudies = [
  {
    id: "texas-community-house",
    name: "Juniper Steps Community House",
    location: "Texas, United States",
    size: "Small team with local volunteers",
    industry: "Community services",
    audience: "Families and neighbourhood volunteers",
    image: "/assets/clients/texas-youth-mentoring.jpg",
    imageAlt: "Young people and adult mentors gathered in a community room",
    context:
      "A neighbourhood centre coordinates youth mentoring, family events, and volunteer shifts.",
    startingPoint:
      "Map the handoffs with sample records before changing any real contact data.",
    phases: [
      {
        title: "Map the work",
        detail:
          "List the decisions staff need to make, where each record comes from, and who should see it.",
      },
      {
        title: "Test a small workflow",
        detail:
          "Compare a sample CRM workflow with the current process. Review access, exports, backups, and upkeep.",
      },
      {
        title: "Choose an exit route",
        detail:
          "Record the full costs, training needs, migration risks, and a tested way to leave.",
      },
    ],
  },
  {
    id: "mexico-city-youth",
    name: "Colectivo Brújula Joven",
    location: "Mexico City, Mexico",
    size: "Small youth-led team",
    industry: "Youth advocacy",
    audience: "Young people and community educators",
    image: "/assets/clients/mexico-city-students.jpg",
    imageAlt: "Students taking part in a community learning session",
    context:
      "A youth advocacy group plans workshops, peer support, and referrals with a small staff team.",
    startingPoint:
      "Identify the least sensitive information needed to coordinate a programme.",
    phases: [
      {
        title: "Reduce the records",
        detail:
          "Keep only information that supports a clear programme decision and assign an owner to each field.",
      },
      {
        title: "Test the handoff",
        detail:
          "Use sample submissions to review notifications, permissions, retention, and deletion steps.",
      },
      {
        title: "Plan for continuity",
        detail:
          "Document backups, access reviews, and who takes over when a team member leaves.",
      },
    ],
  },
  {
    id: "london-relief-network",
    name: "North Quay Relief Network",
    location: "London, United Kingdom",
    size: "Small coordination team",
    industry: "Humanitarian aid",
    audience: "Local residents and relief volunteers",
    image: "/assets/clients/london-community-garden.jpg",
    imageAlt: "A community garden maintained by local residents",
    context:
      "A local relief group coordinates volunteer shifts, supplies, and neighbourhood support.",
    startingPoint:
      "Separate public information from records that need tighter access and a clear retention plan.",
    phases: [
      {
        title: "Set the boundaries",
        detail:
          "Write down what the team should collect, who can access it, and when it should be deleted.",
      },
      {
        title: "Compare workable tools",
        detail:
          "Test a small workflow with sample data and check export, backup, access, and recovery steps.",
      },
      {
        title: "Keep the handover clear",
        detail:
          "Name the maintainer, recurring work, full costs, and the route to export or retire the setup.",
      },
    ],
  },
] as const;
