import './App.css';
import Header from './components/Header';
import InfoCard from './components/InfoCard';
import LightDiagram from './components/LightDiagram';
import ThemeToggle from './components/ThemeToggle';

function App() {
  return (
    <div className="app">
      <ThemeToggle />
      <Header />

      <div className="cards-container">
        <InfoCard
          icon="&#128230;"
          iconClass="supplies"
          accent="teal"
          title="Where to Find Everything"
          items={[
            {
              bold: 'Food:',
              text: 'Cabinet at the end, far left, towards the bottom',
            },
            {
              bold: 'Scooper:',
              text: 'Purple scooper inside the food container',
            },
            {
              bold: 'Supplements & meds:',
              text: 'All lined up on the left counter',
            },
            {
              bold: 'Amazon package (tomorrow):',
              text: 'Greenies peanut butter pill pockets arriving with my name on it — please open it!',
            },
          ]}
          note="Everything you need for meals is on the left counter. It looks like a lot but you'll get the hang of it fast!"
        />

        <InfoCard
          icon="&#9728;&#65039;"
          iconClass="breakfast"
          accent="orange"
          title="Breakfast Routine"
          className="card-wide"
          numbered
          items={[
            {
              bold: 'Scoop the food:',
              text: '1 scoop with the purple scooper, then remove about an index finger\'s worth off the top',
            },
            {
              bold: 'Probiotic:',
              text: '1 scoop (there\'s a small scooper inside the container)',
            },
            {
              bold: 'Dasaquin:',
              text: '1 tablet',
            },
            {
              bold: 'Caprieve:',
              text: '1 dose — it\'s the tall medicine bottle',
            },
            {
              bold: 'Gabapentin:',
              text: '2 capsules — put them in the Greenies peanut butter pill pockets (small green bag, or the Amazon package arriving tomorrow)',
            },
            {
              bold: 'Glandex:',
              text: '1 tablet',
            },
            {
              bold: 'Duralactin:',
              text: '1 tablet',
            },
            {
              bold: 'Psyllium:',
              text: 'Sprinkle about a teaspoon on top',
            },
            {
              bold: 'Instinct Shakers:',
              text: 'Sprinkle a little from the bottle that says "Instinct Shakers"',
            },
            {
              bold: 'Rabbit Entr\u00e9e:',
              text: 'Add a little bit to the mix',
            },
            {
              bold: 'Water & stir:',
              text: 'Add about 1/2 cup of water, then stir it all together',
            },
          ]}
          note="His mouth will probably be watering by this point. He knows the routine!"
        />

        <InfoCard
          icon="&#127769;"
          iconClass="dinner"
          accent="purple"
          title="Dinner Routine"
          numbered
          items={[
            {
              bold: 'Scoop the food:',
              text: '1 scoop (same as breakfast — purple scooper, remove an index finger\'s worth)',
            },
            {
              bold: 'Caprieve:',
              text: 'Both doses from the tall medicine bottle',
            },
            {
              bold: 'Gabapentin:',
              text: 'Put them in the Greenies peanut butter pill pockets',
            },
          ]}
          note="Dinner is way simpler — just the food, Caprieve, and Gabapentin. Easy!"
        />

        <InfoCard
          icon="&#127856;"
          iconClass="treats"
          accent="pink"
          title="Treats & Snacks"
          items={[
            {
              bold: 'Pig ears:',
              text: 'Down the little hall to the right where the pictures are',
            },
            {
              bold: 'Dental bones:',
              text: 'In the kitchen',
            },
            {
              bold: 'How many:',
              text: '1 pig ear and 1 dental bone per day',
            },
            {
              bold: 'When:',
              text: 'Usually after the afternoon walk, then after the night pee',
            },
          ]}
          note="Hope y'all have fun with him!"
        />

        <InfoCard
          icon="&#128161;"
          iconClass="lights"
          accent="yellow"
          title="Google Home Lights"
          items={[
            {
              bold: 'How to use:',
              text: 'Say "Hey Google, turn on [light name]" or "Hey Google, turn off [room] lights"',
            },
            {
              bold: 'Bedroom:',
              text: 'Square light, Bedroom lamp, Dresser light',
            },
            {
              bold: 'Living Room:',
              text: 'Above gray sofa, Light by the window, Right wall, Right walll, Side lamp, Tall ass, Wood light',
            },
            {
              bold: 'Kitchen:',
              text: 'Color Light 12, Fan light',
            },
            {
              bold: 'Office:',
              text: "Avery's desk, In between the desks, Sidelamp",
            },
            {
              bold: 'Dining Room:',
              text: 'Color Light 13',
            },
            {
              bold: 'Fan Lights:',
              text: 'Bedroom 2, Bedroom 3',
            },
            {
              bold: 'Unassigned:',
              text: 'Color Lights',
            },
          ]}
          note="You can also say &quot;Hey Google, turn off all the lights&quot; at bedtime. They're all voice-controlled!"
        />

        <LightDiagram />

        <InfoCard
          icon="&#128221;"
          iconClass="notes"
          accent="indigo"
          title="Good to Know"
          className="card-wide"
          items={[
            {
              bold: 'Neighbor upstairs:',
              text: 'Her name is Jen (white woman) — she\'s really nice!',
            },
            {
              bold: 'Jen\'s parakeet, Myron:',
              text: 'He\'s been sick, so if you hear him making noise that means he\'s getting better. Don\'t worry about it!',
            },
            {
              bold: 'Car keys:',
              text: 'Avery\'s keys to our car are in front of the TV',
            },
            {
              bold: 'Lockbox:',
              text: 'Put the keys back in the lockbox when you\'re done, just in case you get locked out. I do this a lot.',
            },
          ]}
        />
      </div>

      <footer className="footer">
        Made with <span className="footer-heart">&#9829;</span> for Dr. "Pugsley" Bikini's weekend adventure
      </footer>
    </div>
  );
}

export default App;
