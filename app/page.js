import Loader from "@/components/Loader";
import ScrollFX from "@/components/ScrollFX";
import WaveText from "@/components/WaveText";
import Chambers from "@/components/Chambers";
import Days from "@/components/Days";
import Band from "@/components/Band";
import { MAP_W, MAP_H, MAP_PATH } from "@/lib/mapPath";

const T1 = "United Nations General Assembly \u00b7 Security Council \u00b7 Human Rights Council \u00b7 WHO \u00b7 UNEP \u00b7 UN Women \u00b7 ";
const T2 = "Lok Sabha \u00b7 All India Political Parties Meet \u00b7 Hindi and English floors \u00b7 Seat in eight rooms \u00b7 ";

export default function Home() {
  return (
    <>
      <ScrollFX />
      <Loader />
      <nav><a className="u" href="#chambers">Chambers</a><a className="u" href="#scoring">Scoring</a><a className="mk" href="#top">C.</a>
      <span className="navr"><a className="u" href="#schedule">Schedule</a></span></nav>
      <main id="top">
      <header className="ps">
            <p className="pre">Convival MUN Session 2026 presents</p>
            <div className="stage">
              <svg className="map" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true"><path fillRule="evenodd" d={MAP_PATH} /></svg>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img className="gv" src="/gavel.jpg" alt="A hand raising a gavel" width="560" height="720" />
              <a className="rb r1" href="#chambers"><span>{T1.repeat(3)}</span></a>
              <a className="rb r2" href="#chambers"><span>{T2.repeat(4)}</span></a>
              <p className="stk">8 chambers<br />500 seats<br />2 days</p>
            </div>
            <div className="bot"><h1>Convival MUN</h1><p>A two-day in-person conference at Kirori Mal College, New Delhi, scored on research, policy fidelity and drafting. Accent counts for nothing.</p></div>
          </header>
      
      <section className="ty" aria-label="Debate better, not the accent">
      <div className="badge" aria-hidden="true"><svg viewBox="0 0 200 200"><defs><path id="bc" d="M100 100m-80 0a80 80 0 1 1 160 0a80 80 0 1 1-160 0"/></defs><text><textPath href="#bc">Eight chambers • Two days • New Delhi • </textPath></text></svg><b>C</b></div>
      <p className="a slide l" aria-label="Debate"><WaveText text="Debate" /></p><p className="b">better</p><p className="c slide r" aria-label="Not"><WaveText text="Not" /></p>
      <p className="d">the</p><p className="e slide l" aria-label="Accent"><WaveText text="Accent" /></p>
      <p className="f"><span>80</span><i>&amp;</i><span>20</span></p>
      <p className="g2"><b>Research</b><span>/</span><b>Draft</b><span>/</span><b>Negotiate</b><span>/</span><b>Win</b></p>
      </section>
      
      <Band text="Substance over polish · Research · Draft · Negotiate · Win · " />
      <section id="about" className="paper"><img className="gv2" src="/gavel.jpg" alt="" aria-hidden="true" /><span className="tag"><b>[01]</b> // About</span>
      <div className="wwd"><span className="lab">How it works</span><p>Eighty percent of your score is <em>research, policy fidelity, coalition leadership and drafting</em>. Twenty percent is oratory. <em>Zero percent is accent.</em> From 15 days out you get masterclasses and a 90-minute mock clinic with senior collegiate chairs.</p></div></section>
      
      <section id="chambers"><span className="tag"><b>[02]</b> // Chambers · 500 seats</span>
      <div className="wwd" style={{marginBottom:"50px"}}><p>Six UN bodies on <em>Hybrid UNA-USA rules</em> and two bilingual Indian parliamentary chambers. Open one.</p></div>
      <Chambers /></section>
      
      <Band tone="b" rev text="Eight chambers · Two days · Kirori Mal College · New Delhi · " />
      <section id="scoring" className="paper"><span className="tag"><b>[03]</b> // Scoring</span>
      <div className="wwd" style={{marginBottom:"40px"}}><p>Chairs score every session out of <em>100</em>, so no one wins on recency.</p></div>
      <div className="sc">
      <p className="stk2">80% substance<br />20% oratory<br />0% accent</p>
      <div className="sr"><b>25</b><div><strong>Research depth</strong><p>Cite treaties, resolutions, statutes and data. Dismantle opposing claims with verified facts.</p></div></div>
      <div className="sr"><b>20</b><div><strong>Policy fidelity</strong><p>Stay inside your country’s or portfolio’s redlines and voting record.</p></div></div>
      <div className="sr"><b>20</b><div><strong>Lobbying and bloc leadership</strong><p>Build coalitions in caucus without crowding out quieter delegates.</p></div></div>
      <div className="sr"><b>20</b><div><strong>Oratory</strong><p>Hook, policy, solutions. Time management and calm Points of Information.</p></div></div>
      <div className="sr"><b>15</b><div><strong>Resolution craft</strong><p>Legally sound operative clauses with realistic financing and monitoring.</p></div></div>
      <div className="aw">
      <div><b>5</b><span>Best Delegate</span><small>1 per committee</small></div>
      <div><b>3</b><span>High Commendation</span><small>1 per committee</small></div>
      <div><b>2</b><span>Special Mention</span><small>1–2 per committee</small></div>
      <div><b>1</b><span>Verbal Mention</span><small>2–3 per committee</small></div>
      <div><b>1</b><span>Best Position Paper</span><small>1 per committee</small></div></div>
      </div>
      <p className="note">Numbers on the awards are trophy points toward Best Delegation. Ties go to the most Best Delegate awards, then High Commendations. <b>Position papers</b> are due 7 days before the conference, scored out of 20, with a 15% plagiarism limit. Without one you can’t win Best Delegate, High Commendation or Best Position Paper. Live LLM abuse or plagiarism disqualifies you from awards.</p></section>
      
      <Band rev text="Zero points for accent · Evidence first · Speak Hindi or English · " />
      <section id="schedule"><span className="tag"><b>[04]</b> // Schedule</span>
      <div className="tl">
      <div><b>T − 45</b><span>Registration portal opens. Chairs finalized.</span></div>
      <div><b>T − 30</b><span>Country and portfolio allotments and Background Guides released.</span></div>
      <div><b>T − 15</b><span>Masterclasses and 90-minute mock simulation clinics begin.</span></div>
      <div><b>T − 07</b><span>Position papers due. Chair conflict-of-interest disclosures filed.</span></div>
      <div><b>T</b><span>Two days at Kirori Mal College, New Delhi.</span></div>
      <div><b>T + 07</b><span>Post-conference dossier and compiled resolutions.</span></div>
      </div>
      <Days /></section>
      
      <section id="dates" className="blue"><svg className="bgmap" viewBox={`0 0 ${MAP_W} ${MAP_H}`} preserveAspectRatio="xMidYMid slice" aria-hidden="true"><path fillRule="evenodd" d={MAP_PATH} /></svg><span className="tag"><b>[05]</b> // Dates and venue</span>
      <div className="dt"><span className="g">2026</span><span className="g">NEW DELHI</span><span className="n u">Venue: Kirori Mal College, New Delhi · Exact dates to be announced</span></div></section>
      
      <section id="safety" className="paper"><span className="tag"><b>[06]</b> // Safeguarding</span>
      <div className="sf">
      <div><h3>Zero tolerance</h3><p>Harassment, discrimination, bullying, tobacco, vapes, alcohol or drugs mean immediate expulsion without refund, and your institution is told. Female and male Grievance Officers are on site.</p></div>
      <div><h3>Minors</h3><p>Wear your color-coded photo ID at all times. School delegates need written permission from their Teacher-in-Charge to leave the venue.</p></div>
      <div><h3>Medical</h3><p>A first-aid station and a standby ambulance run through every conference hour.</p></div>
      <div><h3>Fair scoring</h3><p>Chairs disclose any school or college overlap from the past three years, and a co-chair scores independently. The Secretary-General and USG Academics audit every Day 2 score jump.</p></div>
      </div></section>
      
      <section className="cta red" id="join"><h2>NEW <span className="bk">D</span>elegates</h2>
      <div><a className="calink" href="#chambers">Pick your chamber</a><p>Registration opens 45 days before the conference.<br />Position papers: academics.convivalmun@gmail.com (to be confirmed)</p></div></section>
      </main>
      <footer><span>Convival MUN 2026 · Kirori Mal College, New Delhi</span><span>Secretary-General · Director-General · USG Academics · Delegate Affairs · Finance · Hospitality, Media and Tech</span></footer>
    </>
  );
}
