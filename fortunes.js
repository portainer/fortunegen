const fortunes = [
  { text: "A container that never crashes has never been to production.", category: "wisdom" },
  { text: "Latest is not a version, it's a cry for help.", category: "wisdom" },
  { text: "Kill the container, keep the data — that's the deal.", category: "wisdom" },
  { text: "A container is just a process wearing a costume.", category: "humor" },
  { text: "You can't spell 'it works in my container' without 'works'.", category: "humor" },
  { text: "Ship it in a container, blame the network later.", category: "humor" },
  { text: "The smaller the image, the bigger the smile.", category: "tech" },
  { text: "A healthy container answers when you knock on /healthz.", category: "tech" },
  { text: "Stateless containers have no regrets.", category: "tech" },
];

const categoryStyles = {
  wisdom: { label: "Wisdom", color: "#7c3aed" },
  humor: { label: "Humor", color: "#1570ef" },
  tech: { label: "Tech", color: "#12b76a" },
};

function getFortune() {
  const index = Math.floor(Math.random() * fortunes.length);
  const fortune = fortunes[index];
  const style = categoryStyles[fortune.category];

  return {
    text: fortune.text,
    category: style.label,
    color: style.color,
  };
}

module.exports = { getFortune };
