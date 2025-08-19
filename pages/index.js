import Head from 'next/head';
import Layout, { siteTitle } from '../components/layout';
import utilStyles from '../styles/utils.module.css';
 
export default function Home() {
  return (
    <Layout home>
      <Head>
        <title>{siteTitle}</title>
      </Head>
      <section className={utilStyles.headingMd}>
        <p>Hello! I am Stephany Ann Dela Pena, I am currently 20 years old, living in San Agustin Candaba Pampanga. I am currently in my 3rd year in University of the Assumption taking the course Bachelor of Science in Information Technology.<br/>
        My <b>hobbies</b> are Reading fiction stories, playing badminton, and mobile games. <br/>
        My <b>Favorite Music</b> is handlebars by jennie kim, I also liked blackping songs like How you like that (HYLT) and also their solos, I support them as a group and not only just my bias. I personally like Jennie Kim and her recent album named "Ruby", her songs are beautiful and I liked to listen to it everyday.
        <br/>
        My <b>Favorite Food</b> are carbonara, fried chicken, sinigang, and bicol express. <br/>
        I see myself in the next 5 years as a successful front-end developer. The future me will work hard to reach her dreams and help her parents have a better life. I want my future self to do well in the path I've chosen today. To my future me, I hope you are getting better at coding. Joking aside, I want you to reach all of your goals in life.
        </p>
        <p>
          (This is a sample website - you’ll be building a site like this on{' '}
          <a href="https://nextjs.org/learn">our Next.js tutorial</a>.)
        </p>
      </section>
    </Layout>
  );
}