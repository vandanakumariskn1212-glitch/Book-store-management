import { Link } from 'react-router-dom'

const About = () => {
  return (
    <main className="store-page">
      <section className="store-panel">
        <p className="home-kicker">About BookNest</p>
        <h1>A cozy corner for every reader</h1>
        <p>
          BookNest is an online bookstore built to make it easy to explore books,
          discover new stories, and find your next favorite read.
        </p>
        <p>From page-turning stories to fresh ideas, there is always something new to discover.</p>
        <Link className="store-button" to="/product">Browse products</Link>
      </section>
    </main>
  )
}

export default About
