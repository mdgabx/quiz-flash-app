import { useState } from "react";

interface SubmitIsPetName {
  onSubmit: (isPetName: boolean) => void;
  name: string;
  onChangeName: (name: string) => void;
}

enum Action {
  EAT = "EAT",
  PLAY = "PLAY",
  SLEEP = "SLEEP"
}

interface Pet {
  hunger: number;
  energy: number;
  happiness: number;
}

enum PetMood {
  HAPPY = "HAPPY", EXCITED = "EXCITED", CONTENT = "CONTENT",
  SAD = "SAD", TIRED = "TIRED", SICK = "SICK", HUNGRY = "HUNGRY",
}

const MOOD_EMOJI: Record<PetMood, string> = {
  [PetMood.HAPPY]: "😊",
  [PetMood.EXCITED]: "🤩",
  [PetMood.CONTENT]: "😌",
  [PetMood.SAD]: "😢",
  [PetMood.TIRED]: "😴",
  [PetMood.SICK]: "🤒",
  [PetMood.HUNGRY]: "🍖",
};

const getMood = (pet: Pet) => {
  if (pet.hunger > 70) return PetMood.HUNGRY;
  if (pet.energy < 30) return PetMood.TIRED;
  if (pet.happiness < 30) return PetMood.SAD;
  if (pet.happiness > 80 && pet.energy > 70) return PetMood.EXCITED;
  if (pet.happiness > 60) return PetMood.HAPPY;
  return PetMood.CONTENT;
}

// helper functions
const applyAction = (prev: Pet, action: Action): Pet => {
  switch (action) {
    case Action.EAT:
      return {
        ...prev,
        hunger: Math.max(0, prev.hunger - 10),
        energy: Math.min(100, prev.energy + 10)
      }
    case Action.PLAY:
      return {
        ...prev,
        energy: Math.max(0, prev.energy - 10),
        happiness: Math.min(100, prev.happiness + 10)
      }
    case Action.SLEEP:
      return {
        ...prev,
        hunger: Math.min(100, prev.hunger + 10),
        energy: Math.min(100, prev.energy + 10)
      }
    default:
      return prev
  }
}

const getLevel = (value: number, invert = false) => {
  const score = invert ? 100 - value : value;
  if (score < 40) return "low";
  if (score <= 60) return "medium";
  return "high";
};


// 1st view
export const SubmitPetname = ({ onSubmit, name, onChangeName }: SubmitIsPetName) => {

  const handleFormSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    onSubmit(true);
  }

  return (
    <section className="base-container info-panel">
      <form className="start-questions" onSubmit={handleFormSubmit}>
        <label htmlFor="pet-name">What is your pet's name?</label>
        <input type="text" id="pet-name" name="pet-name"
          value={name}
          onChange={(e) => onChangeName(e.target.value)}
          required />
        <button type="submit" id="set-name-btn">Start Game</button>
      </form>
    </section>
  )
}


// 2nd view
export const PetStats = ({ petName }: { petName: string }) => {
  const [petStat, setPetStat] = useState({
    hunger: 0,
    happiness: 100,
    energy: 100
  });

  const mood = getMood(petStat);

  const handleAction = (action: Action) => {
    setPetStat((prev) => applyAction(prev, action))
  }


  return (
    <div>
      <section className="base-container game-container">
        <div className="pet-screen">
          <div className="pet-sprite">{MOOD_EMOJI[mood]}</div>
          <div className="pet-name">{petName}</div>
        </div>
        <div className="pet-buttons">
          <button id="eat-action" className="pet-button pet-buttons-left" onClick={() => handleAction(Action.EAT)}>
            EAT
          </button>
          <button id="play-action" className="pet-button pet-buttons-center"
            onClick={() => handleAction(Action.PLAY)}
          >
            PLAY
          </button>
          <button id="sleep-action" className="pet-button pet-buttons-right"
            onClick={() => handleAction(Action.SLEEP)}>
            SLEEP
          </button>
        </div>
      </section>
      <section className="stats-grid">
        <div className="stat-bar stat">
          <div className="stat-header">
            <div className="stat-label">
              <span className="stat-icon">🍽️</span>
              <span className="stat-name">Hunger</span>
            </div>
            <span className="stat-value">{petStat.hunger}%</span>
          </div>
          <div className="stat-progress">
            <div className={`stat-fill ${getLevel(petStat.hunger)}`} style={{ width: `${petStat.hunger}%` }}></div>
          </div>
        </div>
        <div className="stat-bar stat">
          <div className="stat-header">
            <div className="stat-label">
              <span className="stat-icon">⚡</span>
              <span className="stat-name">Energy</span>
            </div>
            <span className="stat-value">{petStat.energy}%</span>
          </div>
          <div className="stat-progress">
            <div
              className={`stat-fill ${getLevel(petStat.energy)}`}
              style={{ width: `${petStat.energy}%` }}></div>
          </div>
        </div>
        <div className="stat-bar stat">
          <div className="stat-header">
            <div className="stat-label">
              <span className="stat-icon">🎈</span>
              <span className="stat-name">Happiness</span>
            </div>
            <span className="stat-value">{petStat.happiness}%</span>
          </div>
          <div className="stat-progress">
            <div
              className={`stat-fill ${getLevel(petStat.happiness)}`}
              style={{ width: `${petStat.happiness}%` }}></div>
          </div>
        </div>
      </section>
      <section className="base-container info-panel">
        <div id="hud">
          <p id="pet-species">Species: Cat</p>
          <p id="pet-fact">
            <b>Pet Fact: </b> The smallest wildcat today is the Black-footed cat
          </p>
        </div>
      </section>
    </div>
  )
}


export const PetGame = () => {
  const [isPetnamed, setIsPetnamed] = useState<boolean>(false);
  const [petName, setPetName] = useState<string>("");

  return (
    <div className="container">
      <header>
        <h1>Digital Pet Game</h1>
        <p>Take care of your virtual companion!</p>
      </header>
      {
        !isPetnamed ? (
          <SubmitPetname
            onSubmit={setIsPetnamed}
            name={petName}
            onChangeName={setPetName}
          />
        ) : (
          <PetStats petName={petName} />
        )
      }
    </div>
  )
};

