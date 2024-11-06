import Introducing from '@/components/sections/main/Introducing';
import Services from '@/components/sections/main/Services';
// import './styles/styles.sass';

export default function Home() {

  return (
    <main className='main'>
      <Introducing />
      <Services />
      <section className='main__skills'></section>
      <section className='main__numbers'></section>
      <section className='main__feedback'></section>
      <section className='main__contactUs'></section>
    </main>
  );
}
