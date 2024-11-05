import Introducing from '@/components/sections/Introducing';
// import './styles/styles.sass';

export default function Home() {

  return (
    <main className='main'>
      <Introducing />
      <section className='main__services'></section>
      <section className='main__skills'></section>
      <section className='main__numbers'></section>
      <section className='main__feedback'></section>
      <section className='main__contactUs'></section>
    </main>
  );
}
