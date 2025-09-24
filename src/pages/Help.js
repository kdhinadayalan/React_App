import React from "react";


export default function Help() {
  return (
    <div className="help-page">
      <h2>Dumb Charades Rules & How to Play</h2>

      <section>
        <h3>Objective</h3>
        <p>
          The goal of Dumb Charades is for one player to <strong>act out a word or phrase</strong> without speaking, 
          while their team tries to <strong>guess the word correctly</strong> within a limited time.
        </p>
      </section>

      <section>
        <h3>Setup</h3>
        <ul>
          <li>Divide players into two or more teams.</li>
          <li>Prepare a list of words or phrases.</li>
          <li>Each team takes turns acting and guessing.</li>
        </ul>
      </section>

      <section>
        <h3>Gameplay</h3>
        <ol>
          <li>Pick a word: The acting player sees a random word from the game.</li>
          <li>Act it out without speaking or mouthing words.</li>
          <li>The team guesses the word before the timer runs out.</li>
          <li>Click <strong>Stop</strong> to pause the timer or <strong>Next Word</strong> to go to the next word.</li>
          <li>Correct guesses earn points; missed words = 0 points.</li>
        </ol>
      </section>

      <section>
        <h3>Rules</h3>
        <ul>
          <li>No speaking, mouthing, or writing the word.</li>
          <li>No pointing at objects related to the word.</li>
          <li>Only gestures and pantomime are allowed.</li>
          <li>Time limit is strict; guess before it runs out.</li>
        </ul>
      </section>

      <section>
        <h3>Winning</h3>
        <p>
          The team with the highest score at the end of all words wins. Optional: Add bonus rounds for harder words.
        </p>
      </section>

      <section>
        <h3>Tips for Players</h3>
        <ul>
          <li>Be creative with gestures.</li>
          <li>Break complex words into syllables or clues.</li>
          <li>Maintain eye contact with your team.</li>
          <li>Stay energetic and expressive to make the game fun!</li>
        </ul>
      </section>
    </div>
  );
}
