import Introducing from '@/components/sections/main/Introducing';
import Services from '@/components/sections/main/Services';
import Skills from '@/components/sections/main/Skills';
// import './styles/styles.sass';

export default function Home() {

  return (
    <main className='main'>
      <Introducing />
      <Services />
      <Skills />
      <section className='main__numbers'></section>
      <section className='main__feedback'></section>
      <section className='main__contactUs'></section>
    </main>
  );
}
