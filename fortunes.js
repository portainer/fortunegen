const fortunes = [
  "A container that never crashes has never been to production.",
  "Latest is not a version, it's a cry for help.",
  "A container is just a process wearing a costume.",
  "You can't spell 'it works in my container' without 'works'.",
  "The smaller the image, the bigger the smile.",
  "Kill the container, keep the data — that's the deal.",
  "Ship it in a container, blame the network later.",
  "A healthy container answers when you knock on /healthz.",
];

function getFortune() {
  const index = Math.floor(Math.random() * fortunes.length);
  return { text: fortunes[index] };
}

module.exports = { getFortune };
