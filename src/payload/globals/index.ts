import type { GlobalConfig } from "payload";
import { linksField } from "../fields";
import { authenticated, revalidateGlobal, TAGS } from "../hooks";

const read = () => true;

export const Site: GlobalConfig = {
  slug: "site",
  label: "Site settings",
  admin: { group: "Settings" },
  access: { read, update: authenticated },
  fields: [
    {
      type: "tabs",
      tabs: [
        {
          label: "Identity",
          fields: [
            { name: "name", type: "text", required: true, defaultValue: "Hammad Ali" },
            {
              name: "headline",
              type: "textarea",
              required: true,
              defaultValue: "I model products, then build the software that ships them.",
              admin: { description: "Home page headline. Draft until confirmed." },
            },
            {
              name: "roleLine",
              type: "text",
              defaultValue: "3D product visualization, AR and full-stack software.",
              admin: { description: "One line under the headline and in search results." },
            },
            { name: "intro", type: "richText", admin: { description: "About page introduction." } },
            { name: "portrait", type: "upload", relationTo: "media" },
            { name: "cv", type: "upload", relationTo: "media", label: "CV (PDF)" },
          ],
        },
        {
          label: "Contact",
          fields: [
            { name: "email", type: "email", admin: { description: "Shown with a copy button in the header and on Contact." } },
            { name: "availability", type: "text", admin: { description: "E.g. Taking on visualization work from March." } },
            { name: "bookingUrl", type: "text", admin: { description: "Link to an existing booking tool (Cal.com, Calendly)." } },
            {
              name: "contactIntro",
              type: "textarea",
              defaultValue: "Tell me what you are making. I reply to every message.",
            },
            linksField({ name: "socials", labels: { singular: "Social link", plural: "Social links" } }),
          ],
        },
        {
          label: "Modules",
          fields: [
            {
              name: "calendarFeedUrl",
              type: "text",
              admin: {
                description:
                  "Private iCal (ICS) feed URL. Synced hourly; imported events stay private until you mark them public. Keep this secret.",
              },
            },
            {
              name: "books",
              type: "group",
              fields: [
                { name: "showRatings", type: "checkbox", defaultValue: false },
                { name: "showNotes", type: "checkbox", defaultValue: false },
              ],
            },
          ],
        },
        {
          label: "SEO",
          fields: [
            { name: "metaDescription", type: "textarea", defaultValue: "3D product visualization and the software that ships it." },
            { name: "ogImage", type: "upload", relationTo: "media" },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [
      revalidateGlobal(TAGS.site, TAGS.home, TAGS.books, TAGS.now),
      async ({ doc, previousDoc, req }) => {
        if (doc.calendarFeedUrl && doc.calendarFeedUrl !== previousDoc?.calendarFeedUrl) {
          await req.payload.jobs.queue({ task: "syncCalendar", queue: "calendar", input: {}, req });
        }
        return doc;
      },
    ],
  },
};

export const Home: GlobalConfig = {
  slug: "home",
  label: "Home page",
  admin: { group: "Settings", description: "Curate what the home page shows. Layout and motion are fixed in code." },
  access: { read, update: authenticated },
  fields: [
    {
      name: "hero",
      type: "group",
      label: "Signature object",
      fields: [
        {
          name: "frames",
          type: "upload",
          relationTo: "media",
          hasMany: true,
          admin: {
            description:
              "Pre-rendered turntable frames, in order, rendered against #e3e6e8. 36 to 72 frames at about 1600 px. Visitors drag to rotate.",
          },
        },
        { name: "poster", type: "upload", relationTo: "media", admin: { description: "Used when no frames are set." } },
        { name: "label", type: "text", admin: { description: "Spec plate title, e.g. the object's name." } },
        {
          name: "specs",
          type: "array",
          admin: { initCollapsed: true },
          fields: [
            {
              type: "row",
              fields: [
                { name: "label", type: "text", required: true, admin: { width: "40%" } },
                { name: "value", type: "text", required: true, admin: { width: "60%" } },
              ],
            },
          ],
        },
      ],
    },
    {
      name: "featured",
      type: "relationship",
      relationTo: "projects",
      hasMany: true,
      admin: { description: "In order. The first is the large lead (ideally 3D or AR). Falls back to projects marked Featured." },
    },
    {
      name: "story",
      type: "group",
      label: "Object to product",
      fields: [
        { name: "project", type: "relationship", relationTo: "projects" },
        { name: "intro", type: "textarea" },
        {
          name: "steps",
          type: "array",
          maxRows: 4,
          fields: [
            {
              name: "stage",
              type: "select",
              required: true,
              options: [
                { label: "Model", value: "model" },
                { label: "Place", value: "place" },
                { label: "Ship", value: "ship" },
                { label: "Architecture", value: "architecture" },
              ],
            },
            { name: "media", type: "upload", relationTo: "media" },
            { name: "text", type: "textarea", required: true },
          ],
        },
      ],
    },
    {
      name: "viewer",
      type: "relationship",
      relationTo: "models",
      label: "Live viewer model",
      admin: { description: "Loaded only when a visitor presses the button." },
    },
    {
      name: "builds",
      type: "relationship",
      relationTo: "projects",
      hasMany: true,
      admin: { description: "Compact list of software builds. Falls back to published web and AI projects." },
    },
    {
      name: "sections",
      type: "group",
      label: "Section headings & copy",
      admin: { description: "Customize every section label, display heading and subtitle on the home page." },
      fields: [
        {
          type: "row",
          fields: [
            { name: "featuredLabel", type: "text", defaultValue: "Selected work", admin: { width: "25%" } },
            { name: "featuredHeading", type: "text", defaultValue: "Work shaped in 3D, shipped in production.", admin: { width: "40%" } },
            { name: "featuredSubtitle", type: "text", defaultValue: "A curated look at the 3D visuals, AR experiences and production software I have delivered.", admin: { width: "35%" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "workflowLabel", type: "text", defaultValue: "The workflow", admin: { width: "25%" } },
            { name: "workflowHeading", type: "text", defaultValue: "How a flat plane becomes a live product.", admin: { width: "75%" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "skillsLabel", type: "text", defaultValue: "What I know", admin: { width: "25%" } },
            { name: "skillsHeading", type: "text", defaultValue: "What I know, from 3D topology to production systems.", admin: { width: "40%" } },
            { name: "skillsSubtitle", type: "text", defaultValue: "Capabilities across 3D visualization, augmented reality, full-stack engineering and applied AI — each backed by real work.", admin: { width: "35%" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "toolsLabel", type: "text", defaultValue: "The tools", admin: { width: "25%" } },
            { name: "toolsHeading", type: "text", defaultValue: "The tools I sculpt, render, and ship with.", admin: { width: "40%" } },
            { name: "toolsSubtitle", type: "text", defaultValue: "The modeling suites, rendering pipelines, web frameworks and containers I reach for daily.", admin: { width: "35%" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "nowLabel", type: "text", defaultValue: "Right now", admin: { width: "25%" } },
            { name: "nowHeading", type: "text", defaultValue: "What I am building and reading right now.", admin: { width: "75%" } },
          ],
        },
        {
          type: "row",
          fields: [
            { name: "contactLabel", type: "text", defaultValue: "Let's talk", admin: { width: "25%" } },
            { name: "contactHeading", type: "text", defaultValue: "Let's talk. Bring your next product off the canvas.", admin: { width: "50%" } },
            { name: "contactButtonLabel", type: "text", defaultValue: "Start a project", admin: { width: "25%" } },
          ],
        },
        {
          name: "contactNote",
          type: "textarea",
          defaultValue: "Have a 3D product to visualize, an AR experience to prototype, or software to ship? Tell me what you are making.",
        },
      ],
    },
  ],
  hooks: { afterChange: [revalidateGlobal(TAGS.home)] },
};

export const Now: GlobalConfig = {
  slug: "now",
  label: "Now",
  admin: { group: "Settings", description: "What you are doing now. Takes a minute to update; the page shows the date you saved." },
  access: { read, update: authenticated },
  fields: [
    { name: "workingOn", type: "relationship", relationTo: "projects", admin: { description: "Linked project (optional)." } },
    { name: "workingOnText", type: "textarea", label: "Working on (free text)" },
    {
      name: "reading",
      type: "relationship",
      relationTo: "books",
      filterOptions: { status: { equals: "reading" } },
      admin: { description: "Only books with status Reading are listed." },
    },
    { name: "availability", type: "text" },
    { name: "note", type: "textarea", maxLength: 400 },
    { name: "showNextEvent", type: "checkbox", defaultValue: true, label: "Show next public calendar event" },
  ],
  hooks: { afterChange: [revalidateGlobal(TAGS.now, TAGS.home)] },
};
