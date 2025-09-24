export default function Services() {
  const services = [
    {
      title: "Web Development",
      image: "https://img.icons8.com/color/96/000000/code.png",
      description:
        "Building responsive and modern websites using HTML, CSS, JavaScript, and React.",
    },
    {
      title: "UI/UX Design",
      image: "https://img.icons8.com/color/96/000000/design.png",
      description:
        "Creating clean, user-friendly designs and prototypes to enhance the user experience.",
    },
    {
      title: "Mobile App Basics",
      image: "https://img.icons8.com/color/96/000000/android-os.png",
      description:
        "Designing and developing simple mobile app prototypes to test and showcase ideas.",
    },
  ];

  return (
    <>
      <h1>Services</h1>
      <p>Here are some of the services I can provide:</p>

      <div className="services-grid">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <img
              src={service.image}
              alt={service.title}
              className="service-icon"
            />
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </div>
    </>
  );
}
