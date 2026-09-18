import React from "react";

interface LinkItem {
  title: string;
  url: string;
}

interface LinkSection {
  heading: string;
  links: LinkItem[];
}

const sections: LinkSection[] = [
  {
    heading: "Programs",
    links: [
      {
        title: "Code for Charity",
        url: "/focus/charity",
      },
      {
        title: "Skills & Fellowships",
        url: "/focus/skills",
      },
      {
        title: "Schools & CS Clubs",
        url: "/focus/schools",
      },
    ],
  },
  {
    heading: "Contact",
    links: [
      {
        title: "Instagram",
        url: "https://www.instagram.com/cosognepal",
      },
      {
        title: "LinkedIn",
        url: "https://linkedin.com/company/cosognepal",
      },
      {
        title: "Facebook",
        url: "https://www.facebook.com/Cosognepal",
      },
    ],
  },
];

export default function LinksPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center px-4 py-12 bg-gray-50">
      <div className="w-full max-w-content space-y-10">
        <div className="text-center space-y-2">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Cosog Nepal
          </h1>
          <p className="text-sm md:text-base text-gray-600">
            Coding for Social Good Nepal
          </p>
        </div>

        {sections.map((section) => (
          <div key={section.heading} className="space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-widest text-gray-500">
              {section.heading}
            </h2>
            <div className="space-y-3">
              {section.links.map((link) => {
                const isExternal = link.url.startsWith("http");
                return (
                  <a
                    key={link.title}
                    href={link.url}
                    {...(isExternal
                      ? { target: "_blank", rel: "noopener noreferrer" }
                      : {})}
                    className="block w-full p-4 bg-white rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-md transition-all duration-200 text-center text-base md:text-lg font-medium text-gray-800 hover:text-gray-900"
                  >
                    {link.title}
                    {isExternal && (
                      <span className="ml-1.5 text-gray-400" aria-hidden>
                        ↗
                      </span>
                    )}
                  </a>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
