import { useState, useRef, useEffect } from "react";
import { createRoot } from "react-dom/client";
import {
  User,
  KeyRound,
  Search,
  Play,
  ListChecks,
  Wallet,
  Settings,
  Sparkles,
  Copy,
  Clock,
  Globe,
  Gift,
  ArrowUpRight,
  ArrowDownLeft,
} from "lucide-react";
import "./panel.css";

const tasks = [
  [
    "Amazon Buy PS5",
    "Amazon",
    "Compare the latest console offers and save a shortlist.",
    "5",
    "3.5",
    "a",
  ],
  [
    "Find weekend flights",
    "Travel",
    "Compare two return flights and flag baggage fees.",
    "8",
    "4.0",
    "✈",
  ],
  [
    "Compare headphones",
    "Audio",
    "Review noise cancellation and battery life across three models.",
    "6",
    "2.5",
    "♫",
  ],
  [
    "Plan a city break",
    "Travel",
    "Collect museum hours and walking directions.",
    "4",
    "3.0",
    "✦",
  ],
];
const activity = [
  ["Spent on Amazon Buy PS5", -5],
  ["Completed task successfully", 142],
  ["Transferred from wallet", 142],
  ["Spent on weekend flights", -8],
  ["Completed task successfully", 120],
  ["Spent on headphones", -6],
] as const;
const tabs = ["Tasks", "Wallet", "Settings"] as const;
const icons = [ListChecks, Wallet, Settings];
function Star() {
  return (
    <i className="coin">
      <Sparkles size={13} fill="white" />
    </i>
  );
}

function Panel() {
  const [user, setUser] = useState("");
  const [name, setName] = useState("");
  const [tab, setTab] = useState<number>(0);
  const [query, setQuery] = useState("");
  const [running, setRunning] = useState("");
  const [prefs, setPrefs] = useState([true, false]);
  const [message, setMessage] = useState("");
  const modal = useRef<HTMLDialogElement>(null);
  const scroll = useRef<HTMLElement>(null);
  useEffect(() => {
    scroll.current?.scrollTo(0, 0);
  }, [tab]);
  function show(text: string) {
    setMessage(text);
    modal.current?.showModal();
  }
  const results = tasks.filter((t) =>
    t.slice(0, 3).join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <>
      {!user ? (
        <section className="welcome">
          <div className="logo">◩</div>
          <h1>Create an Account</h1>
          <p>Enter your details to proceed further</p>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              if (name.trim()) setUser(name.trim());
            }}
          >
            <label>
              Your Name
              <User size={16} />
              <input
                maxLength={36}
                required
                value={name}
                placeholder="Alice Watson"
                onChange={(e) => setName(e.target.value)}
              />
            </label>
            <button className="primary" disabled={!name.trim()}>
              Create New Account
            </button>
          </form>
          <div className="or">Or</div>
          <h2>Import your Account</h2>
          <p>Already have an account? Preview the import flow.</p>
          <label>
            Private Key
            <KeyRound size={16} />
            <input disabled placeholder="Demo only • never enter a real key" />
          </label>
          <button
            className="primary black"
            onClick={() => setUser("Demo profile")}
          >
            Import Account
          </button>
          <small>Local demo · No real accounts or keys</small>
        </section>
      ) : (
        <>
          <header>
            <b>
              <span className="mark">◩</span> KLEO
            </b>
            <span>
              <Star /> 1784 <small>KLEO</small>
            </span>
          </header>
          <main ref={scroll}>
            {tab === 0 && (
              <>
                <h1>Your Personal AI Assistant</h1>
                <p>Select a task and let your personal assistant take over.</p>
                <div className="search">
                  <Search size={17} />
                  <input
                    aria-label="Search cards"
                    type="search"
                    placeholder="Search cards"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                  />
                </div>
                {!results.length && (
                  <article>
                    No tasks found.{" "}
                    <button onClick={() => setQuery("")}>Clear search</button>
                  </article>
                )}
                {results.map(
                  ([title, category, description, xp, rating, mark]) => (
                    <article key={title}>
                      <div className="row">
                        <strong className="brand">{mark}</strong>
                        <div>
                          <b>{title}</b>
                          <small>Created by KLEO</small>
                        </div>
                        <em>🔥 {rating} Rating</em>
                      </div>
                      <p>{description}</p>
                      <div className="chips">
                        <span>
                          <Clock /> Saves 10 min
                        </span>
                        <span>
                          <Globe /> {category}
                        </span>
                        <span>
                          <Gift /> Earn +{xp} XP
                        </span>
                      </div>
                      <button
                        className="primary"
                        aria-pressed={running === title}
                        onClick={() =>
                          setRunning(running === title ? "" : title)
                        }
                      >
                        <Play size={15} />
                        {running === title ? "Stop preview" : "Play Script"}
                      </button>
                      {running === title && (
                        <p role="status">
                          Preview · {description} No external actions will run.
                        </p>
                      )}
                    </article>
                  ),
                )}
              </>
            )}
            {tab === 1 && (
              <>
                <section className="balance">
                  Your balance is
                  <strong>
                    <Star /> 1,454
                  </strong>
                  XP Points
                  <div className="totals">
                    <div>
                      <ArrowUpRight />
                      Total Spent<b>1,546 XP</b>
                    </div>
                    <div>
                      <ArrowDownLeft />
                      Total Received<b>3,000 XP</b>
                    </div>
                  </div>
                  <button
                    className="primary"
                    onClick={() =>
                      show(
                        "Preview only. XP is simulated and no withdrawal was made.",
                      )
                    }
                  >
                    Withdraw Balance
                  </button>
                </section>
                <h2>Previous Transactions</h2>
                <p>Recent activity in your demo wallet</p>
                {activity.map(([title, n], i) => (
                  <article key={i} className="line">
                    <div>
                      {title}
                      <small>{12 - i} Dec 2024</small>
                    </div>
                    <b className={n > 0 ? "plus" : "minus"}>
                      {n > 0 ? "+" : ""}
                      {n} XP
                    </b>
                  </article>
                ))}
              </>
            )}
            {tab === 2 && (
              <>
                <h1>General Settings</h1>
                <article>
                  <div className="line">
                    Profile<b>{user}</b>
                  </div>
                  <div className="line">
                    Language<b>English</b>
                  </div>
                  {["Task notifications", "Weekly report"].map((title, i) => (
                    <div className="line" key={title}>
                      <div>
                        {title}
                        <small>
                          {i ? "Activity summary" : "Updates on your tasks"}
                        </small>
                      </div>
                      <button
                        aria-label={title}
                        role="switch"
                        aria-checked={prefs[i]}
                        onClick={() =>
                          setPrefs(prefs.map((v, j) => (i === j ? !v : v)))
                        }
                      />
                    </div>
                  ))}
                  <div className="line">
                    Session<small>Local preview</small>
                  </div>
                </article>
                <h2>Advanced Settings</h2>
                <p>Changes apply to this session only.</p>
                <article>
                  <div className="line">
                    Profile name
                    <button
                      aria-label="Copy profile name"
                      onClick={async () => {
                        try {
                          await navigator.clipboard.writeText(user);
                          show("Profile name copied.");
                        } catch {
                          show(
                            "Copy unavailable. Your profile name is " + user,
                          );
                        }
                      }}
                    >
                      <Copy size={17} />
                    </button>
                  </div>
                  <button
                    className="line"
                    onClick={() => {
                      setPrefs([true, false]);
                      show("Preferences reset.");
                    }}
                  >
                    Reset preferences
                  </button>
                  <button
                    className="line minus"
                    onClick={() => {
                      setTab(0);
                      setUser("");
                      setName("");
                      setQuery("");
                      setRunning("");
                      setPrefs([true, false]);
                    }}
                  >
                    Sign out
                  </button>
                </article>
              </>
            )}
          </main>
          <nav aria-label="Sections">
            {tabs.map((label, i) => {
              const Icon = icons[i];
              return (
                <button
                  key={label}
                  aria-current={tab === i ? "page" : undefined}
                  onClick={() => setTab(i)}
                >
                  <Icon size={18} />
                  {label}
                </button>
              );
            })}
          </nav>
        </>
      )}
      <dialog aria-label="Panel notice" ref={modal}>
        <p>{message}</p>
        <button className="primary" onClick={() => modal.current?.close()}>
          Close
        </button>
      </dialog>
    </>
  );
}
createRoot(document.getElementById("root")!).render(<Panel />);
