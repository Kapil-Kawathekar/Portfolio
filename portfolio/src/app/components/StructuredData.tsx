export default function StructuredData() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Kapil Kawathekar",
    "jobTitle": "Senior Software Engineer",
    "description": "Senior Software Engineer with 4+ years experience in Python, Django, FastAPI, AWS, and Kubernetes",
    "url": "https://kapil-kawathekar.vercel.app",
    "sameAs": [
      "https://github.com/Kapil-Kawathekar",
      "https://www.linkedin.com/in/kapil-kawathekar-0a8118171",
      "https://leetcode.com/Kapil1998/",
      "https://kapilkawathekar.medium.com/how-to-validate-access-token-for-adfs-amazon-google-and-how-to-verify-signature-of-access-token-511a24aef567"
    ],
    "email": "kapilkawathekar8@gmail.com",
    "telephone": "+918830949808",
    "address": {
      "@type": "PostalAddress",
      "addressCountry": "India"
    },
    "alumniOf": {
      "@type": "CollegeOrUniversity",
      "name": "Pune University",
      "address": {
        "@type": "PostalAddress",
        "addressLocality": "Pune",
        "addressCountry": "India"
      }
    },
    "hasCredential": [
      {
        "@type": "EducationalOccupationalCredential",
        "name": "AWS Certified Solutions Architect - Associate",
        "credentialCategory": "Professional Certification",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Amazon Web Services"
        }
      },
      {
        "@type": "EducationalOccupationalCredential",
        "name": "AWS Certified Developer - Associate",
        "credentialCategory": "Professional Certification",
        "recognizedBy": {
          "@type": "Organization",
          "name": "Amazon Web Services"
        }
      }
    ],
    "workExample": [
      {
        "@type": "SoftwareApplication",
        "name": "Observability Infrastructure",
        "description": "Kubernetes HPA implementation with custom metrics for observability infrastructure",
        "programmingLanguage": ["Python", "Kubernetes", "Docker"],
        "runtimePlatform": "Google Cloud Platform"
      },
      {
        "@type": "SoftwareApplication",
        "name": "Automation Engine",
        "description": "Built automation engine with rules and actions for automatic data processing",
        "programmingLanguage": ["Python", "Django", "PostgreSQL"],
        "runtimePlatform": "Google Cloud Platform"
      },
      {
        "@type": "SoftwareApplication",
        "name": "Microservices Architecture",
        "description": "Developed scalable microservices reducing processing time from 7-8 days to 4-6 hours",
        "programmingLanguage": ["Python", "FastAPI", "Django"],
        "runtimePlatform": "Amazon Web Services"
      }
    ],
    "knowsAbout": [
      "Python Programming",
      "Django Framework",
      "FastAPI",
      "Flask",
      "JavaScript",
      "React.js",
      "Node.js",
      "Amazon Web Services",
      "Google Cloud Platform",
      "Kubernetes",
      "Docker",
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Microservices Architecture",
      "API Development",
      "CI/CD",
      "DevOps",
      "Backend Engineering",
      "Cloud Computing",
      "Software Engineering",
      "Agile Development"
    ],
    "hasOccupation": [
      {
        "@type": "Occupation",
        "name": "Senior Software Engineer",
        "occupationLocation": {
          "@type": "Place",
          "name": "Dialpad"
        },
        "skills": [
          "Python",
          "Kubernetes",
          "Google Cloud Platform",
          "Docker",
          "Redis",
          "Vector Observability",
          "OpenTelemetry"
        ],
        "responsibilities": [
          "Implemented Kubernetes HPA based on custom metrics for observability infrastructure",
          "Developed CI/CD pipelines for smoother deployments",
          "Integrated logs processing pipeline using Vector observability",
          "Developed OpenTelemetry integration library"
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData, null, 2) }}
    />
  );
}