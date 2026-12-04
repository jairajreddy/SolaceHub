const articles = [
  {
    title: 'Make stress feel more manageable',
    text: 'Write down what feels urgent. Pick one thing you can do in the next ten minutes, and give yourself a clear stopping point. If the list still feels overwhelming, share it with someone you trust and ask them to help you choose where to start.',
  },
  {
    title: 'Practice noticing your surroundings',
    text: 'Pause and notice the pressure of your feet against the floor. Look for an object nearby and describe its color, shape, and texture. If your attention wanders, gently bring it back to the object.',
  },
  {
    title: 'Name what you’re feeling',
    text: 'Try finishing the sentence “I feel … because …” without looking for a perfect explanation. You can name more than one feeling. When you’re ready, consider whether you need rest, company, space, or a practical next step.',
  },
  {
    title: 'Make it easier to ask for support',
    text: 'Choose someone you trust and tell them what kind of support would help. You might say, “I’m having a hard week. Could we talk for a few minutes? I’d like someone to listen.” If difficult feelings persist or disrupt daily life, consider talking with a qualified mental health professional.',
  },
]

export default function ArticlesPage() {
  return <div className="well-page inner-page">
    <h1>Wellbeing library</h1>
    <p>Short reads with small steps you can try today.</p>
    {articles.map(({ title, text }) => <article className="well-panel" key={title}>
      <h2>{title}</h2>
      <p>{text}</p>
    </article>)}
  </div>
}
