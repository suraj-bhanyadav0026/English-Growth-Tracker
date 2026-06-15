/* ==========================================================================
   Raj English Growth Tracker JS Logic
   ========================================================================== */

// 1. Static Databases
const QUOTES_BANK = [
  "Consistency beats intensity. 15 minutes of English every day is better than 5 hours on Sunday.",
  "Practice creates confidence. Don't be afraid to make mistakes; they are steps of learning.",
  "Every expert was once a beginner. Keep moving forward, even if slowly.",
  "Speak without fear. Fluency is about communicating your thoughts, not speaking perfectly.",
  "Think in English to speak in English. Try to label objects around you in English without translation pauses.",
  "Your only limit is your mind. Believe you can speak English, and your vocabulary will follow.",
  "Learning a language is a marathon, not a sprint. Maintain your daily streak!",
  "Mistakes are proof that you are trying and moving outside your comfort zone.",
  "Vocabulary is the flesh, grammar is the skeleton, and pronunciation is the clothing of language.",
  "Small daily BBA presentation practices or speaking aloud will make you an interview champion.",
  "Speak English aloud, even if you are just talking to your reflection in the mirror.",
  "Consistency is the magic key that unlocks natural fluency. Never miss two days in a row.",
  "If you cannot speak fast, speak slow. Clear pronunciation beats fast talking.",
  "Confidence comes from action. Start speaking, and confidence will follow naturally.",
  "Every new word you learn is a new building block of your future communication success."
];

const WORD_OF_THE_DAY_BANK = [
  { word: "Resilience", pronunciation: "/rɪˈzɪl.jəns/", hindi: "लचीलापन (कठिनाइयों से उबरने की क्षमता)", meaning: "The capacity to recover quickly from difficulties; toughness.", example: "Her resilience helped her overcome the struggles of learning a new language." },
  { word: "Eloquent", pronunciation: "/ˈel.ə.kwənt/", hindi: "सुवक्ता (प्रभावशाली ढंग से बोलने वाला)", meaning: "Fluent or persuasive in speaking or writing.", example: "She gave an eloquent speech during the BBA seminar." },
  { word: "Diligent", pronunciation: "/ˈdɪl.ɪ.dʒənt/", hindi: "मेहनती (काम में लगन रखने वाला)", meaning: "Showing care and conscientiousness in one's work or duties.", example: "He is a diligent learner who practices speaking every single day." },
  { word: "Articulate", pronunciation: "/ɑːˈtɪk.jə.lət/", hindi: "स्पष्ट रूप से बोलना", meaning: "Having or showing the ability to speak fluently and coherently.", example: "It is important to articulate your thoughts clearly during job interviews." },
  { word: "Meticulous", pronunciation: "/məˈtɪk.jə.ləs/", hindi: "अति सावधान / सूक्ष्म", meaning: "Showing great attention to detail; very careful and precise.", example: "She took meticulous notes on English grammar rules." },
  { word: "Perseverance", pronunciation: "/ˌpɜː.sɪˈvɪə.rəns/", hindi: "दृढ़ता (लगातार प्रयास करना)", meaning: "Persistence in doing something despite difficulty or delay in achieving success.", example: "Learning English requires patience and perseverance." },
  { word: "Enhance", pronunciation: "/ɪnˈhɑːns/", hindi: "सुधारना / बढ़ाना", meaning: "To improve or increase the quality, value, or strength of something.", example: "You can enhance your listening skills by listening to English podcasts." },
  { word: "Comprehend", pronunciation: "/ˌkɒm.prɪˈhend/", hindi: "समझना", meaning: "To understand something fully and grasp its meaning.", example: "Read the BBA textbook slowly to fully comprehend the business terms." },
  { word: "Assertive", pronunciation: "/əˈsɜː.tɪv/", hindi: "दृढ़ / मुखर (आत्मविश्वास से बात रखने वाला)", meaning: "Having or showing a confident and forceful personality.", example: "Being assertive during communication helps in group discussions." },
  { word: "Ambiguous", pronunciation: "/æmˈbɪɡ.ju.əs/", hindi: "अस्पष्ट / दो अर्थों वाला", meaning: "Open to more than one interpretation; having a double meaning.", example: "Avoid using ambiguous words during professional emails." }
];

const PHRASE_OF_THE_DAY_BANK = [
  { phrase: "Break a leg", hindi: "शुभकामनाएं (विशेष रूप से प्रदर्शन से पहले)", meaning: "A superstitious way to wish someone good luck, especially before a performance.", example: "I know you have prepared well for the BBA presentation. Break a leg!" },
  { phrase: "Hit the nail on the head", hindi: "बिल्कुल सही बात कहना", meaning: "To describe exactly what is causing a situation or answer a question correctly.", example: "You hit the nail on the head when you said vocabulary needs revision." },
  { phrase: "Under the weather", hindi: "तबीयत ठीक न होना", meaning: "Feeling slightly sick, tired, or unwell.", example: "I am feeling a bit under the weather today, so I will study grammar at home." },
  { phrase: "Call it a day", hindi: "आज का काम समाप्त करना", meaning: "To stop working on something, especially for the rest of the day.", example: "We have revised 20 words today. Let's call it a day!" },
  { phrase: "Spill the beans", hindi: "रहस्य उजागर करना", meaning: "To reveal secret or confidential information accidentally.", example: "Don't spill the beans about the surprise vocabulary quiz tomorrow." },
  { phrase: "Burn the midnight oil", hindi: "देर रात तक पढ़ाई या काम करना", meaning: "To study or work late into the night.", example: "He burned the midnight oil preparing for his final college placement interview." }
];

const IDIOM_OF_THE_DAY_BANK = [
  { idiom: "Beat around the bush", hindi: "घुमा-फिराकर बात करना (मुख्य मुद्दे पर न आना)", meaning: "Avoid talking about what is important; fail to come to the point.", example: "Stop beating around the bush and state your career goals directly." },
  { idiom: "Bite the bullet", hindi: "मुश्किल परिस्थिति का हिम्मत से सामना करना", meaning: "To face a difficult or unpleasant situation with courage and get it over with.", example: "I had to bite the bullet and speak in English in front of the whole BBA class." },
  { idiom: "Cost an arm and a leg", hindi: "बहुत अधिक महंगा होना", meaning: "To be extremely expensive.", example: "Private English coaching can cost an arm and a leg; this tracker is free!" },
  { idiom: "Piece of cake", hindi: "बहुत आसान काम", meaning: "Something that is very easy to do.", example: "Once you learn the basic tenses, daily speaking practice is a piece of cake." },
  { idiom: "Once in a blue moon", hindi: "कभी-कभार / बहुत दुर्लभ", meaning: "Something that happens very rarely or almost never.", example: "He reads English books once in a blue moon, which is why his vocabulary is low." },
  { idiom: "Blessing in disguise", hindi: "दुख के रूप में सुख (शुरुआत में बुरा पर अंत में अच्छा)", meaning: "A good thing that seemed bad at first.", example: "Failing the first interview was a blessing in disguise because I worked on my fluency." }
];

const SPEAKING_PROMPTS = [
  "Describe your hometown. What are the best places to visit there? What is it famous for?",
  "Describe your BBA college or dream workplace. What kind of environment do you prefer?",
  "Describe your dream job. What responsibilities will you have? Why do you want this job?",
  "Describe your best friend. What qualities do you admire in them? How did you meet?",
  "Talk about your favorite hobby. How did you get interested in it? Why do you enjoy it?",
  "Explain why learning English is important for BBA and college students today.",
  "Describe a book, movie, or speech that inspired you. What was the main message?",
  "Talk about your daily morning routine. What are the first three things you do?",
  "Imagine you are in a job interview. Introduce yourself and describe your career goals in 2 minutes.",
  "If you could travel to any country in the world, where would you go and why?",
  "Talk about a challenge you faced and how you overcame it using hard work and consistency."
];

const WRITING_PROMPTS = [
  "Write 5 sentences about your career goals and how English communication helps you.",
  "Write a short paragraph about your favorite teacher and what they taught you.",
  "Write a polite email requesting your BBA coordinator for a 2-day extension on a project.",
  "Write about a memorable trip you went on with your family or friends.",
  "Explain, in writing, the difference between 'Consistency' and 'Intensity' in studying.",
  "Write down a list of 5 things you are grateful for today and explain why.",
  "Write a brief summary of a news article or video you watched recently in English.",
  "Write 10 sentences about how you plan to use English in your dream job."
];

const PRACTICE_EXERCISES = {
  mcq: [
    { question: "She _____ to the library yesterday to study grammar.", options: ["go", "went", "gone", "goes"], correct: 1 },
    { question: "Neither of the BBA students _____ completed the communication assignment yet.", options: ["has", "have", "are", "having"], correct: 0 },
    { question: "I am looking forward to _____ you at the placement drive next week.", options: ["see", "seeing", "saw", "seen"], correct: 1 },
    { question: "He is very good _____ speaking English in front of crowds.", options: ["at", "in", "on", "with"], correct: 0 },
    { question: "If it rains tomorrow, we _____ cancel the outdoor speech practice.", options: ["will", "would", "would have", "had"], correct: 0 },
    { question: "Every student in the English class _____ received a vocabulary notebook.", options: ["has", "have", "are", "is"], correct: 0 }
  ],
  fill: [
    { question: "They have been studying English vocabulary _____ three years.", answer: "for" },
    { question: "I am preparing _____ my job placement interview next Monday.", answer: "for" },
    { question: "She speaks English fluently, but she is working on _____ vocabulary.", answer: "her" },
    { question: "The BBA project is focused _____ improving corporate communication skills.", answer: "on" },
    { question: "Consistency is key _____ language learning and habit building.", answer: "to" }
  ],
  match: [
    { left: "Resilience", right: "लचीलापन" },
    { left: "Eloquent", right: "सुवक्ता" },
    { left: "Diligence", right: "मेहनत / लगन" },
    { left: "Confidence", right: "आत्मविश्वास" },
    { left: "Articulate", right: "स्पष्ट वक्ता" },
    { left: "Comprehend", right: "समझना" }
  ],
  correction: [
    { wrong: "He don't speak English clearly.", right: "He doesn't speak English clearly." },
    { wrong: "She is more taller than her BBA class friend.", right: "She is taller than her BBA class friend." },
    { wrong: "I have went to Delhi for the interview last year.", right: "I went to Delhi for the interview last year." },
    { wrong: "Me and my friend are preparing for the presentations.", right: "My friend and I are preparing for the presentations." },
    { wrong: "They was playing vocabulary matching games yesterday.", right: "They were playing vocabulary matching games yesterday." }
  ]
};

const MISSION_SYSTEM = [
  { id: "mis_speaks", title: "Speaking Sprint", desc: "Log 60 minutes of speaking in the Speaking Tracker.", target: 60, type: "speakingMinutes", xp: 100, completed: false },
  { id: "mis_vocab", title: "Word Collector", desc: "Add 15 new words to your Vocabulary Vault.", target: 15, type: "vocabCount", xp: 100, completed: false },
  { id: "mis_days", title: "Unstoppable", desc: "Reach a study streak of 7 days.", target: 7, type: "streak", xp: 150, completed: false },
  { id: "mis_journal", title: "reflective Learner", desc: "Write 5 English Journal entries to reflect on learning.", target: 5, type: "journalCount", xp: 120, completed: false }
];

const ACHIEVEMENTS_LIST = [
  { id: "ach_first", name: "First Step", desc: "Complete your first day of English tasks.", icon: "🏅" },
  { id: "ach_streak_7", name: "Weekly Warrior", desc: "Maintain a study streak of 7 days.", icon: "🔥" },
  { id: "ach_streak_15", name: "Consistent Thinker", desc: "Maintain a study streak of 15 days.", icon: "🎯" },
  { id: "ach_streak_30", name: "Habit Master", desc: "Maintain a study streak of 30 days.", icon: "👑" },
  { id: "ach_vocab_10", name: "Word Gatherer", desc: "Save 10 vocabulary words in the vault.", icon: "📚" },
  { id: "ach_vocab_50", name: "Vocab Scholar", desc: "Save 50 vocabulary words in the vault.", icon: "🎓" },
  { id: "ach_vocab_100", name: "Dictionary Mind", desc: "Save 100 vocabulary words in the vault.", icon: "🔮" },
  { id: "ach_practice_50", name: "Practice Champion", desc: "Gain 50 XP through Practice Arena exercises.", icon: "⚡" },
  { id: "ach_speaking_100", name: "Orator", desc: "Log 100 total speaking minutes.", icon: "🗣️" }
];

// 2. Application State Manager
class StateManager {
  constructor() {
    this.key = "raj_english_tracker_state";
    this.defaultState = {
      version: "1.0",
      settings: {
        theme: "dark",
        focusMode: false,
        dreamGoal: "Preparing for job placement interviews & college presentations"
      },
      stats: {
        totalXp: 0,
        level: 1,
        currentStreak: 0,
        bestStreak: 0,
        totalDaysStudied: 0,
        totalTasksCompleted: 0,
        practiceXp: 0,
        lastActiveDate: ""
      },
      checklist: {
        vocabulary: false,
        listening: false,
        speaking: false,
        reading: false,
        writing: false,
        pronunciation: false,
        communication: false,
        grammar: false,
        thinking: false,
        revision: false
      },
      trackers: {
        speakingMinutes: 0,
        listeningMinutes: 0,
        readingPages: 0,
        readingArticles: 0,
        readingMinutes: 0,
        writingSentences: 0,
        writingParagraphs: 0,
        writingSessions: 0
      },
      trackerHistory: {}, // YYYY-MM-DD: { speakingMinutes, ... }
      dailyHistory: {}, // YYYY-MM-DD: { xpEarned, tasksCompleted, checklistState }
      vocabulary: [],
      notes: [],
      journal: [],
      goals: [],
      challenges: {
        date: "",
        active: {} // { desc, type, target, current, rewardXp, completed }
      },
      missions: [], // User progress for active missions
      unlockedAchievements: [] // unlocked badge IDs
    };

    this.state = this.loadState();
    this.initMissions();
    this.checkDailyReset();
  }

  loadState() {
    try {
      const stored = localStorage.getItem(this.key);
      if (stored) {
        const parsed = JSON.parse(stored);
        // Merge with defaults to handle updates smoothly
        return this.deepMerge(this.defaultState, parsed);
      }
    } catch (e) {
      console.error("Failed loading local storage state, using default:", e);
    }
    return JSON.parse(JSON.stringify(this.defaultState));
  }

  saveState() {
    try {
      localStorage.setItem(this.key, JSON.stringify(this.state));
    } catch (e) {
      console.error("Failed saving state to local storage:", e);
    }
  }

  deepMerge(target, source) {
    for (const key of Object.keys(source)) {
      if (source[key] instanceof Object && key in target) {
        Object.assign(source[key], this.deepMerge(target[key], source[key]));
      }
    }
    return Object.assign(target, source);
  }

  initMissions() {
    if (!this.state.missions || this.state.missions.length === 0) {
      this.state.missions = MISSION_SYSTEM.map(m => ({ ...m }));
      this.saveState();
    }
  }

  getTodayString() {
    const today = new Date();
    const yyyy = today.getFullYear();
    const mm = String(today.getMonth() + 1).padStart(2, '0');
    const dd = String(today.getDate()).padStart(2, '0');
    return `${yyyy}-${mm}-${dd}`;
  }

  checkDailyReset() {
    const todayStr = this.getTodayString();
    const lastActive = this.state.stats.lastActiveDate;

    if (lastActive !== todayStr) {
      // It's a new day! Handle Streak Calculations
      this.calculateStreakOnNewDay(lastActive, todayStr);

      // Save yesterday's state to dailyHistory if there is a record
      if (lastActive) {
        let yesterdayTasks = 0;
        Object.values(this.state.checklist).forEach(v => { if (v) yesterdayTasks++; });

        this.state.dailyHistory[lastActive] = {
          xpEarned: this.calculateDayXpEarned(this.state.checklist),
          tasksCompleted: yesterdayTasks,
          checklistState: { ...this.state.checklist }
        };

        // Save yesterday's trackers into trackerHistory
        this.state.trackerHistory[lastActive] = { ...this.state.trackers };
      }

      // Reset today's checklist
      Object.keys(this.state.checklist).forEach(k => {
        this.state.checklist[k] = false;
      });

      // Reset daily trackers
      Object.keys(this.state.trackers).forEach(k => {
        this.state.trackers[k] = 0;
      });

      // Setup New Daily Challenge
      this.generateDailyChallenge(todayStr);

      // Update active dates
      this.state.stats.lastActiveDate = todayStr;
      this.saveState();
    }
  }

  calculateStreakOnNewDay(lastActive, todayStr) {
    if (!lastActive) {
      // First time loading the app ever
      this.state.stats.currentStreak = 0;
      this.state.stats.totalDaysStudied = 1;
      return;
    }

    const lastDate = new Date(lastActive);
    const todayDate = new Date(todayStr);
    const diffTime = Math.abs(todayDate - lastDate);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

    // Calculate tasks completed yesterday
    let completedYesterday = 0;
    Object.values(this.state.checklist).forEach(v => { if (v) completedYesterday++; });

    if (diffDays === 1) {
      // Yesterday was studied. Did they complete at least one task?
      if (completedYesterday > 0) {
        this.state.stats.currentStreak++;
        this.state.stats.totalDaysStudied++;
        if (this.state.stats.currentStreak > this.state.stats.bestStreak) {
          this.state.stats.bestStreak = this.state.stats.currentStreak;
        }
      } else {
        // They logged in but did 0 tasks yesterday, streak is broken
        this.state.stats.currentStreak = 0;
      }
    } else if (diffDays > 1) {
      // They skipped one or more days, streak reset
      this.state.stats.currentStreak = 0;
    }
  }

  calculateDayXpEarned(checklistState) {
    const xpTable = {
      vocabulary: 10,
      listening: 10,
      speaking: 15,
      reading: 10,
      writing: 15,
      pronunciation: 10,
      communication: 15,
      grammar: 10,
      thinking: 10,
      revision: 10
    };
    let earned = 0;
    Object.keys(checklistState).forEach(k => {
      if (checklistState[k]) {
        earned += (xpTable[k] || 10);
      }
    });
    return earned;
  }

  generateDailyChallenge(todayStr) {
    const challenges = [
      { desc: "Speak for 10 extra minutes today.", type: "speaking", target: 10, rewardXp: 20 },
      { desc: "Save 3 new words in your Vocabulary Vault.", type: "vocab", target: 3, rewardXp: 20 },
      { desc: "Write at least 5 sentences in your Journal.", type: "writing", target: 5, rewardXp: 25 },
      { desc: "Complete 2 quick practice exercises.", type: "practice", target: 2, rewardXp: 20 },
      { desc: "Read English articles for 15 minutes.", type: "reading", target: 15, rewardXp: 20 }
    ];

    // Pick a pseudo-random challenge using day of the month
    const dayIndex = new Date(todayStr).getDate() % challenges.length;
    const picked = challenges[dayIndex];

    this.state.challenges = {
      date: todayStr,
      active: {
        desc: picked.desc,
        type: picked.type,
        target: picked.target,
        current: 0,
        rewardXp: picked.rewardXp,
        completed: false
      }
    };
  }

  updateChallengeProgress(type, amount) {
    const active = this.state.challenges.active;
    if (active && active.type === type && !active.completed) {
      active.current += amount;
      if (active.current >= active.target) {
        active.current = active.target;
        active.completed = true;
        this.rewardXP(active.rewardXp);
        ui.showCelebration(`Daily Challenge Completed! +${active.rewardXp} XP`);
      }
      this.saveState();
      ui.renderChecklistAndTrackers();
    }
  }

  toggleChecklistItem(taskKey) {
    const xpTable = {
      vocabulary: 10,
      listening: 10,
      speaking: 15,
      reading: 10,
      writing: 15,
      pronunciation: 10,
      communication: 15,
      grammar: 10,
      thinking: 10,
      revision: 10
    };

    const isChecked = !this.state.checklist[taskKey];
    this.state.checklist[taskKey] = isChecked;

    const xpGained = xpTable[taskKey] || 10;
    if (isChecked) {
      this.rewardXP(xpGained);
      this.state.stats.totalTasksCompleted++;
      
      // If they complete the first task of the day and current streak is 0, initialize it to 1
      if (this.state.stats.currentStreak === 0) {
        this.state.stats.currentStreak = 1;
        if (this.state.stats.currentStreak > this.state.stats.bestStreak) {
          this.state.stats.bestStreak = this.state.stats.currentStreak;
        }
      }

      // Check if all daily tasks are completed
      let allDone = true;
      Object.values(this.state.checklist).forEach(val => { if (!val) allDone = false; });
      if (allDone) {
        this.rewardXP(30); // bonus XP for complete checklist
        ui.triggerConfetti();
        ui.showCelebration("Congratulations! Daily Checklist Completed! +30 XP Bonus!");
      }
    } else {
      this.rewardXP(-xpGained);
      this.state.stats.totalTasksCompleted = Math.max(0, this.state.stats.totalTasksCompleted - 1);
    }

    this.updateMissionsProgress();
    this.checkAchievements();
    this.saveState();
    ui.renderDashboard();
    ui.renderChecklistAndTrackers();
    ui.renderAnalytics();
  }

  rewardXP(amount) {
    this.state.stats.totalXp = Math.max(0, this.state.stats.totalXp + amount);
    // Standard Level Up Calculation: 100 XP per Level
    const newLevel = Math.floor(this.state.stats.totalXp / 100) + 1;
    if (newLevel > this.state.stats.level) {
      this.state.stats.level = newLevel;
      ui.showCelebration(`LEVEL UP! You reached Level ${newLevel}!`);
    }
    this.saveState();
  }

  saveTrackers(data) {
    // Add today's tracker fields to current state
    this.state.trackers.speakingMinutes += data.speakingMinutes;
    this.state.trackers.listeningMinutes += data.listeningMinutes;
    this.state.trackers.readingPages += data.readingPages;
    this.state.trackers.readingArticles += data.readingArticles;
    this.state.trackers.readingMinutes += data.readingMinutes;
    this.state.trackers.writingSentences += data.writingSentences;
    this.state.trackers.writingParagraphs += data.writingParagraphs;
    this.state.trackers.writingSessions += data.writingSessions;

    // Grant small XP for tracking logs (preventing exploits: 1 XP per minute logged, max 20 XP daily)
    const totalMinutesLogged = data.speakingMinutes + data.listeningMinutes + data.readingMinutes;
    if (totalMinutesLogged > 0) {
      const logXp = Math.min(20, Math.ceil(totalMinutesLogged / 5));
      this.rewardXP(logXp);
    }

    // Update Daily Challenges Progress
    if (data.speakingMinutes > 0) this.updateChallengeProgress("speaking", data.speakingMinutes);
    if (data.readingMinutes > 0) this.updateChallengeProgress("reading", data.readingMinutes);
    if (data.writingSentences > 0) this.updateChallengeProgress("writing", data.writingSentences);

    this.updateMissionsProgress();
    this.checkAchievements();
    this.saveState();
    ui.renderDashboard();
    ui.renderChecklistAndTrackers();
    ui.renderAnalytics();
  }

  updateMissionsProgress() {
    // Speaking mission
    const speakMission = this.state.missions.find(m => m.id === "mis_speaks");
    if (speakMission && !speakMission.completed) {
      const totalSpeaking = this.calculateTotalSpeakingMinutes();
      speakMission.current = Math.min(speakMission.target, totalSpeaking);
      if (speakMission.current >= speakMission.target) {
        speakMission.completed = true;
        this.rewardXP(speakMission.xp);
        ui.showCelebration(`Mission Completed: ${speakMission.title}! +${speakMission.xp} XP`);
      }
    }

    // Vocab mission
    const vocabMission = this.state.missions.find(m => m.id === "mis_vocab");
    if (vocabMission && !vocabMission.completed) {
      vocabMission.current = Math.min(vocabMission.target, this.state.vocabulary.length);
      if (vocabMission.current >= vocabMission.target) {
        vocabMission.completed = true;
        this.rewardXP(vocabMission.xp);
        ui.showCelebration(`Mission Completed: ${vocabMission.title}! +${vocabMission.xp} XP`);
      }
    }

    // Streak mission
    const streakMission = this.state.missions.find(m => m.id === "mis_days");
    if (streakMission && !streakMission.completed) {
      streakMission.current = Math.min(streakMission.target, this.state.stats.currentStreak);
      if (streakMission.current >= streakMission.target) {
        streakMission.completed = true;
        this.rewardXP(streakMission.xp);
        ui.showCelebration(`Mission Completed: ${streakMission.title}! +${streakMission.xp} XP`);
      }
    }

    // Journal mission
    const journalMission = this.state.missions.find(m => m.id === "mis_journal");
    if (journalMission && !journalMission.completed) {
      journalMission.current = Math.min(journalMission.target, this.state.journal.length);
      if (journalMission.current >= journalMission.target) {
        journalMission.completed = true;
        this.rewardXP(journalMission.xp);
        ui.showCelebration(`Mission Completed: ${journalMission.title}! +${journalMission.xp} XP`);
      }
    }
  }

  calculateTotalSpeakingMinutes() {
    let minutes = this.state.trackers.speakingMinutes;
    Object.values(this.state.trackerHistory).forEach(h => {
      if (h.speakingMinutes) minutes += h.speakingMinutes;
    });
    return minutes;
  }

  calculateTotalListeningMinutes() {
    let minutes = this.state.trackers.listeningMinutes;
    Object.values(this.state.trackerHistory).forEach(h => {
      if (h.listeningMinutes) minutes += h.listeningMinutes;
    });
    return minutes;
  }

  calculateTotalReadingMinutes() {
    let minutes = this.state.trackers.readingMinutes;
    Object.values(this.state.trackerHistory).forEach(h => {
      if (h.readingMinutes) minutes += h.readingMinutes;
    });
    return minutes;
  }

  checkAchievements() {
    const uBadges = this.state.unlockedAchievements;

    const checkAndUnlock = (id, condition) => {
      if (!uBadges.includes(id) && condition) {
        uBadges.push(id);
        const ach = ACHIEVEMENTS_LIST.find(a => a.id === id);
        ui.showCelebration(`🏆 Achievement Unlocked: ${ach.name}!`);
        this.rewardXP(50); // standard achievement XP reward
      }
    };

    // 1. First Step
    let completedCount = 0;
    Object.values(this.state.checklist).forEach(v => { if (v) completedCount++; });
    checkAndUnlock("ach_first", completedCount > 0 || this.state.stats.totalDaysStudied > 1);

    // 2. Streaks
    checkAndUnlock("ach_streak_7", this.state.stats.currentStreak >= 7);
    checkAndUnlock("ach_streak_15", this.state.stats.currentStreak >= 15);
    checkAndUnlock("ach_streak_30", this.state.stats.currentStreak >= 30);

    // 3. Vocab sizes
    const vLen = this.state.vocabulary.length;
    checkAndUnlock("ach_vocab_10", vLen >= 10);
    checkAndUnlock("ach_vocab_50", vLen >= 50);
    checkAndUnlock("ach_vocab_100", vLen >= 100);

    // 4. Practice Xp
    checkAndUnlock("ach_practice_50", this.state.stats.practiceXp >= 50);

    // 5. Total Speaking minutes
    checkAndUnlock("ach_speaking_100", this.calculateTotalSpeakingMinutes() >= 100);
  }

  resetTodayProgress() {
    Object.keys(this.state.checklist).forEach(k => {
      this.state.checklist[k] = false;
    });
    Object.keys(this.state.trackers).forEach(k => {
      this.state.trackers[k] = 0;
    });
    this.saveState();
    ui.renderDashboard();
    ui.renderChecklistAndTrackers();
    ui.renderAnalytics();
  }

  wipeAll() {
    localStorage.removeItem(this.key);
    this.state = JSON.parse(JSON.stringify(this.defaultState));
    this.initMissions();
    this.saveState();
    window.location.reload();
  }
}

// 3. UI Renderer and Interaction Manager
class UIManager {
  constructor() {
    // Elements Cache
    this.tabs = document.querySelectorAll(".nav-item");
    this.sections = document.querySelectorAll(".tab-content");
    this.themeBtns = {
      light: document.getElementById("theme-btn-light"),
      dark: document.getElementById("theme-btn-dark"),
      quickToggle: document.getElementById("quick-theme-toggle")
    };

    this.activeTab = "dashboard";
    this.confettiCanvas = document.getElementById("celebration-canvas");
    this.confettiCtx = this.confettiCanvas.getContext("2d");
    this.confettiActive = false;
    this.confettiParticles = [];

    // State Variables for Practice Game
    this.practiceMode = "";
    this.practiceScore = 0;
    this.currentPracticeIndex = 0;
    this.revisionSelection = [];
    this.revisionIndex = 0;

    // Speech Voice settings
    this.speechSynth = window.speechSynthesis;
    this.englishVoice = null;
    this.initSpeech();
  }

  init() {
    this.setupListeners();
    this.setupModals();
    this.renderAll();
    this.applyTheme(stateManager.state.settings.theme);
    this.generateDailyContent();
    this.resizeConfettiCanvas();
    window.addEventListener("resize", () => this.resizeConfettiCanvas());
  }

  setupListeners() {
    // Navigation Tabs
    this.tabs.forEach(tab => {
      tab.addEventListener("click", () => {
        this.tabs.forEach(t => t.classList.remove("active"));
        tab.classList.add("active");
        
        const target = tab.dataset.tab;
        this.sections.forEach(sec => {
          sec.classList.remove("active");
          if (sec.id === target) sec.classList.add("active");
        });

        this.activeTab = target;
        this.onTabChange(target);
      });
    });

    // Theme Switchers
    this.themeBtns.light.addEventListener("click", () => this.setTheme("light"));
    this.themeBtns.dark.addEventListener("click", () => this.setTheme("dark"));
    this.themeBtns.quickToggle.addEventListener("click", () => {
      const curr = stateManager.state.settings.theme;
      this.setTheme(curr === "dark" ? "light" : "dark");
    });

    // Edit Dream Goal triggers
    document.getElementById("edit-dream-goal-btn").addEventListener("click", () => {
      this.openModal("modal-dream-goal");
      document.getElementById("input-dream-goal").value = stateManager.state.settings.dreamGoal;
    });

    document.getElementById("save-dream-goal-btn").addEventListener("click", () => {
      const val = document.getElementById("input-dream-goal").value.trim() || document.getElementById("select-preset-goals").value;
      if (val) {
        stateManager.state.settings.dreamGoal = val;
        stateManager.saveState();
        this.renderDashboard();
        this.closeModal("modal-dream-goal");
      }
    });

    document.getElementById("select-preset-goals").addEventListener("change", (e) => {
      if (e.target.value) {
        document.getElementById("input-dream-goal").value = e.target.value;
      }
    });

    // Goal change inside settings
    document.getElementById("save-settings-goals").addEventListener("click", () => {
      const val = document.getElementById("settings-dream-goal-input").value.trim();
      if (val) {
        stateManager.state.settings.dreamGoal = val;
        stateManager.saveState();
        this.renderDashboard();
        alert("English Goal motivation updated successfully!");
      }
    });

    // Save Trackers Form
    document.getElementById("tracker-input-form").addEventListener("submit", (e) => {
      e.preventDefault();
      const speaking = parseInt(document.getElementById("track-speaking").value) || 0;
      const listening = parseInt(document.getElementById("track-listening").value) || 0;
      const readPages = parseInt(document.getElementById("track-reading-pages").value) || 0;
      const readArticles = parseInt(document.getElementById("track-reading-articles").value) || 0;
      const readMins = parseInt(document.getElementById("track-reading-mins").value) || 0;
      const writeSent = parseInt(document.getElementById("track-writing-sentences").value) || 0;
      const writePara = parseInt(document.getElementById("track-writing-paragraphs").value) || 0;
      const writeSess = parseInt(document.getElementById("track-writing-sessions").value) || 0;

      stateManager.saveTrackers({
        speakingMinutes: speaking,
        listeningMinutes: listening,
        readingPages: readPages,
        readingArticles: readArticles,
        readingMinutes: readMins,
        writingSentences: writeSent,
        writingParagraphs: writePara,
        writingSessions: writeSess
      });

      // Clear input values
      document.getElementById("track-speaking").value = 0;
      document.getElementById("track-listening").value = 0;
      document.getElementById("track-reading-pages").value = 0;
      document.getElementById("track-reading-articles").value = 0;
      document.getElementById("track-reading-mins").value = 0;
      document.getElementById("track-writing-sentences").value = 0;
      document.getElementById("track-writing-paragraphs").value = 0;
      document.getElementById("track-writing-sessions").value = 0;

      alert("Study practice logged successfully!");
    });

    // Focus Mode trigger
    document.getElementById("focus-mode-toggle").addEventListener("click", () => {
      const curr = stateManager.state.settings.focusMode;
      stateManager.state.settings.focusMode = !curr;
      stateManager.saveState();
      this.renderChecklistAndTrackers();
    });

    // Vocabulary Action triggers
    document.getElementById("open-add-vocab-btn").addEventListener("click", () => {
      document.getElementById("vocab-modal-title").innerText = "Add Word to Vault";
      document.getElementById("vocab-edit-id").value = "";
      document.getElementById("vocab-input-word").value = "";
      document.getElementById("vocab-input-meaning").value = "";
      document.getElementById("vocab-input-example").value = "";
      document.getElementById("vocab-input-category").value = "General";
      document.getElementById("vocab-input-difficulty").value = "medium";
      this.openModal("modal-add-vocab");
    });

    document.getElementById("save-vocab-word-btn").addEventListener("click", () => {
      this.saveVocabWord();
    });

    document.getElementById("vocab-search").addEventListener("input", () => this.renderVocabList());
    document.getElementById("vocab-filter-category").addEventListener("change", () => this.renderVocabList());
    document.getElementById("vocab-filter-difficulty").addEventListener("change", () => this.renderVocabList());
    document.getElementById("vocab-sort").addEventListener("change", () => this.renderVocabList());

    // Quotes carousel & highlight prompts
    document.getElementById("new-quote-btn").addEventListener("click", () => {
      const rand = QUOTES_BANK[Math.floor(Math.random() * QUOTES_BANK.length)];
      document.getElementById("motivational-quote").innerText = rand;
    });

    document.getElementById("new-writing-prompt-btn").addEventListener("click", () => {
      const rand = WRITING_PROMPTS[Math.floor(Math.random() * WRITING_PROMPTS.length)];
      document.getElementById("writing-prompt-text").innerText = rand;
    });

    document.getElementById("new-speaking-prompt-btn").addEventListener("click", () => {
      const rand = SPEAKING_PROMPTS[Math.floor(Math.random() * SPEAKING_PROMPTS.length)];
      document.getElementById("speaking-prompt-text").innerText = rand;
    });

    // Notes Board Actions
    document.getElementById("open-add-note-btn").addEventListener("click", () => {
      document.getElementById("note-modal-title").innerText = "Create Study Note";
      document.getElementById("note-edit-id").value = "";
      document.getElementById("note-input-title").value = "";
      document.getElementById("note-input-content").value = "";
      document.getElementById("note-input-category").value = "Grammar";
      this.openModal("modal-add-note");
    });

    document.getElementById("save-note-btn").addEventListener("click", () => {
      this.saveStudyNote();
    });

    document.getElementById("note-search").addEventListener("input", () => this.renderNotesList());
    document.getElementById("note-filter-category").addEventListener("change", () => this.renderNotesList());

    // Journal Entry Actions
    document.getElementById("open-journal-btn").addEventListener("click", () => {
      document.getElementById("journal-modal-title").innerText = "Write Daily Journal Entry";
      document.getElementById("journal-edit-id").value = "";
      document.getElementById("journal-date-tag").innerText = `Date: ${new Date().toLocaleDateString(undefined, { dateStyle: "long" })}`;
      document.getElementById("journal-input-content").value = "";
      this.openModal("modal-add-journal");
    });

    document.getElementById("save-journal-btn").addEventListener("click", () => {
      this.saveJournalEntry();
    });

    // Practice Category triggers
    document.querySelectorAll(".practice-mode-card").forEach(c => {
      c.querySelector(".start-practice-btn").addEventListener("click", () => {
        const mode = c.dataset.mode;
        this.startPracticeArena(mode);
      });
    });

    document.getElementById("quit-practice-btn").addEventListener("click", () => {
      document.getElementById("practice-playground").style.display = "none";
    });

    // Settings backup/restore
    document.getElementById("export-data-btn").addEventListener("click", () => this.exportStateData());
    document.getElementById("import-data-file").addEventListener("change", (e) => this.importStateData(e));
    document.getElementById("reset-today-btn").addEventListener("click", () => {
      if (confirm("Are you sure you want to reset today's checklist and tracker numbers?")) {
        stateManager.resetTodayProgress();
        alert("Today's stats reset!");
      }
    });
    document.getElementById("wipe-all-btn").addEventListener("click", () => {
      if (confirm("CRITICAL WARNING: This will delete ALL history, saved vocabulary, notes, and progress. This cannot be undone! Type YES to confirm.")) {
        stateManager.wipeAll();
      }
    });
  }

  onTabChange(tabName) {
    if (tabName === "analytics") {
      this.renderAnalytics();
    } else if (tabName === "vocabulary") {
      this.renderVocabList();
      this.initRevisionSystem();
    } else if (tabName === "notes") {
      this.renderNotesList();
      this.renderJournalEntries();
    }
  }

  setupModals() {
    // Handle close actions for all modals
    document.querySelectorAll("[data-close]").forEach(el => {
      el.addEventListener("click", (e) => {
        const overlay = el.closest(".modal-overlay");
        if (overlay) overlay.classList.remove("active");
      });
    });

    // Close on clicking backdrop
    document.querySelectorAll(".modal-overlay").forEach(overlay => {
      overlay.addEventListener("click", (e) => {
        if (e.target === overlay) overlay.classList.remove("active");
      });
    });
  }

  openModal(id) {
    document.getElementById(id).classList.add("active");
  }

  closeModal(id) {
    document.getElementById(id).classList.remove("active");
  }

  // Visual Themes
  setTheme(theme) {
    stateManager.state.settings.theme = theme;
    stateManager.saveState();
    this.applyTheme(theme);
  }

  applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    if (theme === "light") {
      this.themeBtns.light.classList.add("active");
      this.themeBtns.dark.classList.remove("active");
    } else {
      this.themeBtns.light.classList.remove("active");
      this.themeBtns.dark.classList.add("active");
    }
    // Redraw charts since grid lines shift contrast
    if (this.activeTab === "analytics") {
      this.renderAnalytics();
    }
  }

  // Speech API Handler
  initSpeech() {
    if (!this.speechSynth) return;
    
    const setVoice = () => {
      const voices = this.speechSynth.getVoices();
      // Look for a clean English voice (prefer Google US or UK English)
      this.englishVoice = voices.find(v => v.lang.includes("en-US")) || 
                           voices.find(v => v.lang.includes("en-GB")) || 
                           voices.find(v => v.lang.includes("en")) || 
                           voices[0];
    };

    setVoice();
    if (this.speechSynth.onvoiceschanged !== undefined) {
      this.speechSynth.onvoiceschanged = setVoice;
    }
  }

  speakText(text) {
    if (!this.speechSynth || this.speechSynth.speaking) return;
    const utterance = new SpeechSynthesisUtterance(text);
    if (this.englishVoice) utterance.voice = this.englishVoice;
    utterance.rate = 0.85; // slightly slower for learners
    this.speechSynth.speak(utterance);
  }

  // Confetti Animation for completes
  resizeConfettiCanvas() {
    this.confettiCanvas.width = window.innerWidth;
    this.confettiCanvas.height = window.innerHeight;
  }

  triggerConfetti() {
    this.confettiActive = true;
    this.confettiParticles = [];
    const colors = ["#3b82f6", "#10b981", "#fbbf24", "#ef4444", "#a78bfa"];

    for (let i = 0; i < 150; i++) {
      this.confettiParticles.push({
        x: Math.random() * this.confettiCanvas.width,
        y: Math.random() * this.confettiCanvas.height - this.confettiCanvas.height,
        size: Math.random() * 8 + 4,
        color: colors[Math.floor(Math.random() * colors.length)],
        speedX: Math.random() * 4 - 2,
        speedY: Math.random() * 5 + 3,
        rotation: Math.random() * 360,
        rotationSpeed: Math.random() * 4 - 2
      });
    }

    const runLoop = () => {
      if (!this.confettiActive) return;
      this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
      
      let aliveCount = 0;
      this.confettiParticles.forEach(p => {
        p.y += p.speedY;
        p.x += p.speedX;
        p.rotation += p.rotationSpeed;

        if (p.y < this.confettiCanvas.height) {
          aliveCount++;
          this.confettiCtx.save();
          this.confettiCtx.translate(p.x, p.y);
          this.confettiCtx.rotate((p.rotation * Math.PI) / 180);
          this.confettiCtx.fillStyle = p.color;
          this.confettiCtx.fillRect(-p.size / 2, -p.size / 2, p.size, p.size);
          this.confettiCtx.restore();
        }
      });

      if (aliveCount > 0) {
        requestAnimationFrame(runLoop);
      } else {
        this.confettiActive = false;
        this.confettiCtx.clearRect(0, 0, this.confettiCanvas.width, this.confettiCanvas.height);
      }
    };

    runLoop();
    setTimeout(() => {
      this.confettiActive = false;
    }, 4000);
  }

  showCelebration(text) {
    // Render a nice feedback toast
    const container = document.createElement("div");
    container.style.position = "fixed";
    container.style.bottom = "100px";
    container.style.left = "50%";
    container.style.transform = "translateX(-50%)";
    container.style.backgroundColor = "var(--success)";
    container.style.color = "#ffffff";
    container.style.padding = "16px 28px";
    container.style.borderRadius = "var(--border-radius-md)";
    container.style.fontWeight = "800";
    container.style.boxShadow = "var(--shadow-lg)";
    container.style.zIndex = "10000";
    container.style.display = "flex";
    container.style.alignItems = "center";
    container.style.gap = "10px";
    container.style.fontFamily = "var(--font-heading)";
    container.style.fontSize = "1.1rem";
    container.style.animation = "slide-down 0.3s cubic-bezier(0.18, 0.89, 0.32, 1.28)";

    container.innerHTML = `<span>🎉</span> <span>${text}</span>`;
    document.body.appendChild(container);

    setTimeout(() => {
      container.style.transition = "opacity 0.5s ease";
      container.style.opacity = "0";
      setTimeout(() => container.remove(), 500);
    }, 3000);
  }

  // Daily HIGHLIGHT Content (Word/Phrase/Idiom of the Day)
  generateDailyContent() {
    const today = new Date();
    // Use day count since epoch to coordinate stable rotate indexes daily
    const dayEpoch = Math.floor(today.getTime() / (1000 * 60 * 60 * 24));

    // Word
    const wIndex = dayEpoch % WORD_OF_THE_DAY_BANK.length;
    const wordObj = WORD_OF_THE_DAY_BANK[wIndex];
    document.getElementById("wotd-word").innerText = wordObj.word;
    document.getElementById("wotd-pronunciation").innerText = wordObj.pronunciation;
    document.getElementById("wotd-example").innerText = `"${wordObj.example}"`;
    document.querySelector("#save-wotd-btn").onclick = () => this.saveFeaturedWord(wordObj);

    // Phrase
    const pIndex = dayEpoch % PHRASE_OF_THE_DAY_BANK.length;
    const phraseObj = PHRASE_OF_THE_DAY_BANK[pIndex];
    document.getElementById("potd-phrase").innerText = phraseObj.phrase;
    document.getElementById("potd-example").innerText = `"${phraseObj.example}"`;

    // Idiom
    const iIndex = dayEpoch % IDIOM_OF_THE_DAY_BANK.length;
    const idiomObj = IDIOM_OF_THE_DAY_BANK[iIndex];
    document.getElementById("iotd-idiom").innerText = idiomObj.idiom;
    document.getElementById("iotd-example").innerText = `"${idiomObj.example}"`;

    // Setup speech synthesis buttons
    document.getElementById("play-wotd-btn").onclick = () => this.speakText(wordObj.word);
    document.getElementById("play-potd-btn").onclick = () => this.speakText(phraseObj.phrase);
    document.getElementById("play-iotd-btn").onclick = () => this.speakText(idiomObj.idiom);

    // Initial Quote text
    const quoteIndex = dayEpoch % QUOTES_BANK.length;
    document.getElementById("motivational-quote").innerText = QUOTES_BANK[quoteIndex];
  }

  saveFeaturedWord(obj) {
    const exists = stateManager.state.vocabulary.find(v => v.word.toLowerCase() === obj.word.toLowerCase());
    if (exists) {
      alert("This word is already saved in your vault!");
      return;
    }

    stateManager.state.vocabulary.push({
      id: crypto.randomUUID ? crypto.randomUUID() : String(Math.random()),
      word: obj.word,
      meaning: `${obj.meaning} (Hindi: ${obj.hindi})`,
      example: obj.example,
      category: "General",
      difficulty: "medium",
      dateAdded: stateManager.getTodayString(),
      revisionCount: 0,
      needsPractice: false
    });
    
    stateManager.rewardXP(5);
    stateManager.updateMissionsProgress();
    stateManager.checkAchievements();
    stateManager.saveState();
    this.renderDashboard();
    this.showCelebration("Saved word to vault! +5 XP");
  }

  // Render Core Loops
  renderAll() {
    this.renderDashboard();
    this.renderChecklistAndTrackers();
    this.renderAnalytics();
  }

  renderDashboard() {
    const stats = stateManager.state.stats;
    const totalXp = stats.totalXp;
    
    // Header Stats
    document.getElementById("current-date-display").innerText = new Date().toLocaleDateString(undefined, { weekday: "long", year: "numeric", month: "long", day: "numeric" });
    document.getElementById("header-level").innerText = stats.level;
    document.getElementById("header-streak").innerText = stats.currentStreak;
    document.getElementById("settings-dream-goal-input").value = stateManager.state.settings.dreamGoal;

    // Dream Banner Goal text
    document.getElementById("dream-goal-text").innerText = stateManager.state.settings.dreamGoal || "Set your motivation goal in Settings!";

    // XP calculation parameters
    const baseLevelXp = (stats.level - 1) * 100;
    const currentLvlXp = totalXp - baseLevelXp;
    document.getElementById("current-xp").innerText = currentLvlXp;
    document.getElementById("next-level-xp").innerText = "100 XP";
    document.getElementById("total-xp-display").innerText = `Total Earned: ${totalXp} XP`;

    const xpPercent = Math.min(100, Math.max(0, (currentLvlXp / 100) * 100));
    document.getElementById("xp-progress-bar").style.width = `${xpPercent}%`;

    // Badges Names
    let badgeName = "Beginner";
    if (stats.level >= 20) badgeName = "English Master";
    else if (stats.level >= 10) badgeName = "Advanced Learner";
    else if (stats.level >= 5) badgeName = "Speaker";
    else if (stats.level >= 4) badgeName = "Communicator";
    else if (stats.level >= 3) badgeName = "Explorer";
    else if (stats.level >= 2) badgeName = "Learner";
    document.getElementById("level-badge-name").innerText = badgeName;

    // Streaks Card
    document.getElementById("stats-current-streak").innerText = stats.currentStreak;
    document.getElementById("stats-best-streak").innerText = stats.bestStreak;
    document.getElementById("stats-total-days").innerText = `Total Study Days: ${stats.totalDaysStudied}`;

    // Completed checklist ratio calculation
    let completedCount = 0;
    const listKeys = Object.keys(stateManager.state.checklist);
    listKeys.forEach(k => {
      if (stateManager.state.checklist[k]) completedCount++;
    });

    const completionPct = listKeys.length > 0 ? Math.round((completedCount / listKeys.length) * 100) : 0;
    document.getElementById("today-completion-pct").innerText = `${completionPct}%`;
    document.getElementById("today-tasks-ratio").innerText = `${completedCount} / ${listKeys.length} Tasks`;

    // Radial Progress dasharray mapping
    const dashVal = (completionPct / 100) * 100;
    document.getElementById("today-progress-radial").setAttribute("stroke-dasharray", `${dashVal}, 100`);

    // Dynamic Personal Coach message
    let coachMsg = "Good consistency builds fluent speaking habits! Start today's first checklist task.";
    if (completedCount === 0) {
      coachMsg = "Your English trainer is waiting! Tick off your first practice item to gain XP.";
    } else if (completedCount < 5) {
      coachMsg = "You're off to a solid start. Try writing your Daily Journal entries to boost writing confidence!";
    } else if (completedCount < 10) {
      coachMsg = "Excellent progress! Log your speaking minutes in the tracker to update analytics.";
    } else {
      coachMsg = "Outstanding! Perfect 10/10 day. Keep this momentum for your next corporate presentations!";
    }
    document.getElementById("coach-message").innerText = coachMsg;

    // Consistency score compact
    const consistencyScore = this.calculateOverallConsistency();
    document.getElementById("overall-consistency-score").innerText = `${consistencyScore}%`;
  }

  renderChecklistAndTrackers() {
    const listContainer = document.getElementById("checklist-tasks-list");
    listContainer.innerHTML = "";

    const tasks = [
      { key: "vocabulary", title: "Vocabulary Practice", desc: "Learn 10–20 words and revise older saved words." },
      { key: "listening", title: "Listening Practice", desc: "Listen to English (podcasts, videos) for 20–30 minutes." },
      { key: "speaking", title: "Speaking Practice", desc: "Speak English aloud for 15–30 minutes (mirror/prompts)." },
      { key: "reading", title: "Reading Practice", desc: "Read English news, articles, BBA materials, or stories." },
      { key: "writing", title: "Writing Practice", desc: "Write sentences, emails, summary logs, or thoughts." },
      { key: "pronunciation", title: "Pronunciation Practice", desc: "Practice speaking clearly and matching phonetic sounds." },
      { key: "communication", title: "Communication Practice", desc: "Practice mock business conversations or interviews." },
      { key: "grammar", title: "Grammar Practice", desc: "Study one grammatical rule (Tenses, Passive Voice, Prepositions)." },
      { key: "thinking", title: "Thinking in English", desc: "Form thoughts directly in English without translation pauses." },
      { key: "revision", title: "Concepts Revision", desc: "Revise old grammar rules, saved vocabulary vault cards." }
    ];

    const isFocus = stateManager.state.settings.focusMode;
    document.getElementById("focus-mode-toggle").querySelector(".btn-text").innerText = `Focus Mode: ${isFocus ? "On" : "Off"}`;

    tasks.forEach(task => {
      const isChecked = stateManager.state.checklist[task.key];
      
      // If focus mode is on, hide checked tasks to reduce distraction
      if (isFocus && isChecked) return;

      const item = document.createElement("div");
      item.className = `checklist-item ${isChecked ? "checked" : ""}`;
      item.innerHTML = `
        <div class="checkbox-trigger">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"/>
          </svg>
        </div>
        <div class="checklist-item-content">
          <h4 class="checklist-item-title">${task.title}</h4>
          <p class="checklist-item-desc">${task.desc}</p>
        </div>
        <div class="checklist-item-xp-badge">+${(task.key === "speaking" || task.key === "writing" || task.key === "communication") ? 15 : 10} XP</div>
      `;

      item.addEventListener("click", () => {
        stateManager.toggleChecklistItem(task.key);
      });

      listContainer.appendChild(item);
    });

    // Render Daily Challenge Banner
    const challenge = stateManager.state.challenges.active;
    if (challenge) {
      document.getElementById("challenge-description").innerText = challenge.desc;
      document.getElementById("challenge-progress-text").innerText = `${challenge.current} / ${challenge.target}`;
      const pct = Math.min(100, (challenge.current / challenge.target) * 100);
      document.getElementById("challenge-progress-bar").style.width = `${pct}%`;
      
      if (challenge.completed) {
        document.getElementById("challenge-xp").innerText = "COMPLETED";
      } else {
        document.getElementById("challenge-xp").innerText = `+${challenge.rewardXp} XP`;
      }
    }

    // Render trackers summaries
    const track = stateManager.state.trackers;
    document.getElementById("summary-speaking").innerText = `${track.speakingMinutes} mins`;
    document.getElementById("summary-listening").innerText = `${track.listeningMinutes} mins`;
    document.getElementById("summary-reading").innerText = `${track.readingPages} pages, ${track.readingMinutes} mins`;
    document.getElementById("summary-writing").innerText = `${track.writingSentences} sentences`;

    // Render Missions
    const missionsContainer = document.getElementById("missions-container");
    missionsContainer.innerHTML = "";

    stateManager.state.missions.forEach(m => {
      const card = document.createElement("div");
      card.className = `mission-card ${m.completed ? "completed" : ""}`;
      
      const percent = Math.round((m.current / m.target) * 100);

      card.innerHTML = `
        <div class="mission-header">
          <span class="mission-title">${m.title}</span>
          <span class="badge mission-badge">${m.completed ? "Done" : "Active"}</span>
        </div>
        <p class="mission-desc">${m.desc}</p>
        <div class="mission-progress-block">
          <div class="progress-bar-container">
            <div class="progress-bar-fill" style="width: ${percent}%;"></div>
          </div>
          <div class="mission-progress-text-row">
            <span>${m.current} / ${m.target}</span>
            <span class="mission-reward">${m.completed ? "Reward Claimed" : `+${m.xp} XP`}</span>
          </div>
        </div>
      `;
      missionsContainer.appendChild(card);
    });
  }

  // ---------------- VOCABULARY VAULT CRUD ----------------
  saveVocabWord() {
    const id = document.getElementById("vocab-edit-id").value;
    const word = document.getElementById("vocab-input-word").value.trim();
    const meaning = document.getElementById("vocab-input-meaning").value.trim();
    const example = document.getElementById("vocab-input-example").value.trim();
    const category = document.getElementById("vocab-input-category").value;
    const difficulty = document.getElementById("vocab-input-difficulty").value;

    if (!word || !meaning || !example) {
      alert("Please fill in all required fields marked with *");
      return;
    }

    if (id) {
      // Edit mode
      const idx = stateManager.state.vocabulary.findIndex(v => v.id === id);
      if (idx !== -1) {
        stateManager.state.vocabulary[idx].word = word;
        stateManager.state.vocabulary[idx].meaning = meaning;
        stateManager.state.vocabulary[idx].example = example;
        stateManager.state.vocabulary[idx].category = category;
        stateManager.state.vocabulary[idx].difficulty = difficulty;
      }
    } else {
      // Add mode
      stateManager.state.vocabulary.push({
        id: crypto.randomUUID ? crypto.randomUUID() : String(Math.random()),
        word,
        meaning,
        example,
        category,
        difficulty,
        dateAdded: stateManager.getTodayString(),
        revisionCount: 0,
        needsPractice: false
      });
      stateManager.rewardXP(10);
      stateManager.updateChallengeProgress("vocab", 1);
      this.showCelebration("New Vocabulary Word Saved! +10 XP");
    }

    stateManager.updateMissionsProgress();
    stateManager.checkAchievements();
    stateManager.saveState();
    this.closeModal("modal-add-vocab");
    this.renderVocabList();
    this.renderDashboard();
  }

  editVocabWord(id) {
    const vocab = stateManager.state.vocabulary.find(v => v.id === id);
    if (!vocab) return;

    document.getElementById("vocab-modal-title").innerText = "Edit Vocabulary Word";
    document.getElementById("vocab-edit-id").value = vocab.id;
    document.getElementById("vocab-input-word").value = vocab.word;
    document.getElementById("vocab-input-meaning").value = vocab.meaning;
    document.getElementById("vocab-input-example").value = vocab.example;
    document.getElementById("vocab-input-category").value = vocab.category || "General";
    document.getElementById("vocab-input-difficulty").value = vocab.difficulty || "medium";

    this.openModal("modal-add-vocab");
  }

  deleteVocabWord(id) {
    if (confirm("Are you sure you want to delete this word?")) {
      stateManager.state.vocabulary = stateManager.state.vocabulary.filter(v => v.id !== id);
      stateManager.saveState();
      this.renderVocabList();
      this.renderDashboard();
    }
  }

  renderVocabList() {
    const listContainer = document.getElementById("vocab-list-container");
    listContainer.innerHTML = "";

    const search = document.getElementById("vocab-search").value.toLowerCase();
    const catFilter = document.getElementById("vocab-filter-category").value;
    const diffFilter = document.getElementById("vocab-filter-difficulty").value;
    const sortBy = document.getElementById("vocab-sort").value;

    let filtered = stateManager.state.vocabulary.filter(v => {
      const matchesSearch = v.word.toLowerCase().includes(search) || 
                            v.meaning.toLowerCase().includes(search) || 
                            v.example.toLowerCase().includes(search);
      const matchesCategory = catFilter === "all" || v.category === catFilter;
      const matchesDifficulty = diffFilter === "all" || v.difficulty === diffFilter;
      return matchesSearch && matchesCategory && matchesDifficulty;
    });

    // Sorting
    filtered.sort((a, b) => {
      if (sortBy === "date-desc") return new Date(b.dateAdded) - new Date(a.dateAdded);
      if (sortBy === "date-asc") return new Date(a.dateAdded) - new Date(b.dateAdded);
      if (sortBy === "alpha-asc") return a.word.localeCompare(b.word);
      if (sortBy === "alpha-desc") return b.word.localeCompare(a.word);
      return 0;
    });

    document.getElementById("total-vocab-count").innerText = stateManager.state.vocabulary.length;

    if (filtered.length === 0) {
      listContainer.innerHTML = `<p style="grid-column: 1/-1; text-align: center; color: var(--text-secondary); padding: 40px;">No vocabulary words found matching filters. Press "Add New Word" to expand your vault!</p>`;
      return;
    }

    filtered.forEach(v => {
      const card = document.createElement("div");
      card.className = "vocab-card";
      card.innerHTML = `
        <div>
          <div class="vocab-card-header">
            <span class="vocab-card-word">${v.word}</span>
            <div class="vocab-card-actions">
              <button class="speaker-btn small-speaker" data-word="${v.word}">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="width:14px;height:14px;">
                  <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/>
                  <path d="M15.54 8.46a5 5 0 0 1 0 7.07"/>
                </svg>
              </button>
              <button class="edit-btn edit-vocab-trigger" data-id="${v.id}">✏️</button>
              <button class="edit-btn delete-vocab-trigger" data-id="${v.id}">🗑️</button>
            </div>
          </div>
          <div class="vocab-card-body">
            <p class="vocab-card-meaning">${v.meaning}</p>
            <p class="vocab-card-example">${v.example}</p>
          </div>
        </div>
        <div class="vocab-card-meta">
          <span class="meta-pill">${v.category || "General"}</span>
          <span class="meta-pill difficulty-${v.difficulty || "medium"}">${v.difficulty || "medium"}</span>
          <span class="meta-pill">Revisions: ${v.revisionCount || 0}</span>
        </div>
      `;

      // Event handlers
      card.querySelector(".small-speaker").addEventListener("click", () => this.speakText(v.word));
      card.querySelector(".edit-vocab-trigger").addEventListener("click", () => this.editVocabWord(v.id));
      card.querySelector(".delete-vocab-trigger").addEventListener("click", () => this.deleteVocabWord(v.id));

      listContainer.appendChild(card);
    });
  }

  // ---------------- REVISION CARD ARENA ----------------
  initRevisionSystem() {
    const vocab = stateManager.state.vocabulary;
    const arena = document.getElementById("revision-arena");
    
    if (vocab.length < 3) {
      arena.className = "revision-arena-empty";
      arena.innerHTML = `
        <div class="revision-empty-message">
          <h4>Need More Words</h4>
          <p>Add at least 3 vocabulary words to your vault to unlock the revision system.</p>
        </div>
      `;
      return;
    }

    // Pick 5 random words (or less if vault length is small)
    this.revisionSelection = [];
    const temp = [...vocab];
    const size = Math.min(5, vocab.length);
    for (let i = 0; i < size; i++) {
      const idx = Math.floor(Math.random() * temp.length);
      this.revisionSelection.push(temp.splice(idx, 1)[0]);
    }

    this.revisionIndex = 0;
    this.showRevisionCard();
  }

  showRevisionCard() {
    const container = document.getElementById("revision-arena");
    container.className = "";
    container.innerHTML = "";

    if (this.revisionIndex >= this.revisionSelection.length) {
      container.className = "revision-arena-empty";
      container.innerHTML = `
        <div class="revision-empty-message">
          <h4>🎉 Session Finished!</h4>
          <p>You have revised your vocabulary for today. Keep building your word vault!</p>
          <button class="action-btn primary-btn" id="restart-revision-btn" style="margin-top: 15px;">Revise Again</button>
        </div>
      `;
      document.getElementById("restart-revision-btn").onclick = () => this.initRevisionSystem();
      return;
    }

    const item = this.revisionSelection[this.revisionIndex];
    const card = document.createElement("div");
    card.className = "flashcard-container";
    card.innerHTML = `
      <span class="revision-card-difficulty ${item.difficulty || "medium"}">${item.difficulty || "medium"}</span>
      <h3 class="revision-card-word">${item.word}</h3>
      <button class="action-btn outline-btn revision-card-reveal-btn" id="reveal-card-back-btn">Reveal Meaning</button>
      <div class="revision-card-back" id="revision-card-back-side" style="display: none;">
        <hr>
        <p class="vocab-card-meaning">${item.meaning}</p>
        <p class="vocab-card-example">"${item.example}"</p>
        
        <div class="revision-buttons-row">
          <button class="action-btn primary-btn" id="rev-btn-remembered" style="background-color: var(--success);">Reviewed (Got it!)</button>
          <button class="action-btn outline-btn danger-outline" id="rev-btn-practice">Needs Practice</button>
        </div>
      </div>
    `;

    container.appendChild(card);

    // Event hooks
    document.getElementById("reveal-card-back-btn").addEventListener("click", (e) => {
      document.getElementById("revision-card-back-side").style.display = "block";
      e.target.style.display = "none";
    });

    document.getElementById("rev-btn-remembered").addEventListener("click", () => {
      this.gradeRevisionWord(item.id, false);
    });

    document.getElementById("rev-btn-practice").addEventListener("click", () => {
      this.gradeRevisionWord(item.id, true);
    });
  }

  gradeRevisionWord(id, needsPractice) {
    const vocabIndex = stateManager.state.vocabulary.findIndex(v => v.id === id);
    if (vocabIndex !== -1) {
      stateManager.state.vocabulary[vocabIndex].revisionCount = (stateManager.state.vocabulary[vocabIndex].revisionCount || 0) + 1;
      stateManager.state.vocabulary[vocabIndex].needsPractice = needsPractice;
    }

    stateManager.rewardXP(3); // reward XP for revising
    stateManager.saveState();
    
    this.revisionIndex++;
    this.showRevisionCard();
  }

  // ---------------- STUDY NOTES CRUD ----------------
  saveStudyNote() {
    const id = document.getElementById("note-edit-id").value;
    const title = document.getElementById("note-input-title").value.trim();
    const content = document.getElementById("note-input-content").value.trim();
    const category = document.getElementById("note-input-category").value;

    if (!title || !content) {
      alert("Please fill in Note Title and Note Content!");
      return;
    }

    if (id) {
      // Edit
      const idx = stateManager.state.notes.findIndex(n => n.id === id);
      if (idx !== -1) {
        stateManager.state.notes[idx].title = title;
        stateManager.state.notes[idx].content = content;
        stateManager.state.notes[idx].category = category;
      }
    } else {
      // Add
      stateManager.state.notes.push({
        id: crypto.randomUUID ? crypto.randomUUID() : String(Math.random()),
        title,
        content,
        category,
        dateAdded: stateManager.getTodayString()
      });
      stateManager.rewardXP(10);
      this.showCelebration("Study Note Created! +10 XP");
    }

    stateManager.saveState();
    this.closeModal("modal-add-note");
    this.renderNotesList();
  }

  editStudyNote(id) {
    const note = stateManager.state.notes.find(n => n.id === id);
    if (!note) return;

    document.getElementById("note-modal-title").innerText = "Edit Study Note";
    document.getElementById("note-edit-id").value = note.id;
    document.getElementById("note-input-title").value = note.title;
    document.getElementById("note-input-content").value = note.content;
    document.getElementById("note-input-category").value = note.category;

    this.openModal("modal-add-note");
  }

  deleteStudyNote(id) {
    if (confirm("Are you sure you want to delete this study note?")) {
      stateManager.state.notes = stateManager.state.notes.filter(n => n.id !== id);
      stateManager.saveState();
      this.renderNotesList();
    }
  }

  renderNotesList() {
    const listContainer = document.getElementById("notes-list-container");
    listContainer.innerHTML = "";

    const search = document.getElementById("note-search").value.toLowerCase();
    const cat = document.getElementById("note-filter-category").value;

    const filtered = stateManager.state.notes.filter(n => {
      const matchesSearch = n.title.toLowerCase().includes(search) || n.content.toLowerCase().includes(search);
      const matchesCat = cat === "all" || n.category === cat;
      return matchesSearch && matchesCat;
    });

    if (filtered.length === 0) {
      listContainer.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-secondary);padding:20px;">No notes found. Create notes on tenses, grammar rules, or interview templates!</p>`;
      return;
    }

    filtered.forEach(n => {
      const card = document.createElement("div");
      card.className = "note-card";
      card.innerHTML = `
        <div>
          <div class="vocab-card-header">
            <h4 class="note-card-title">${n.title}</h4>
            <div class="vocab-card-actions">
              <button class="edit-btn edit-note-trigger">✏️</button>
              <button class="edit-btn delete-note-trigger">🗑️</button>
            </div>
          </div>
          <p class="note-card-content">${n.content}</p>
        </div>
        <div class="vocab-card-meta">
          <span class="meta-pill">${n.category}</span>
          <span class="meta-pill">${new Date(n.dateAdded).toLocaleDateString()}</span>
        </div>
      `;

      card.querySelector(".edit-note-trigger").onclick = () => this.editStudyNote(n.id);
      card.querySelector(".delete-note-trigger").onclick = () => this.deleteStudyNote(n.id);

      listContainer.appendChild(card);
    });
  }

  // ---------------- JOURNAL ENTRIES CRUD ----------------
  saveJournalEntry() {
    const id = document.getElementById("journal-edit-id").value;
    const content = document.getElementById("journal-input-content").value.trim();

    if (!content) {
      alert("Journal content cannot be empty!");
      return;
    }

    if (id) {
      // Edit
      const idx = stateManager.state.journal.findIndex(j => j.id === id);
      if (idx !== -1) {
        stateManager.state.journal[idx].content = content;
      }
    } else {
      // Add
      stateManager.state.journal.push({
        id: crypto.randomUUID ? crypto.randomUUID() : String(Math.random()),
        date: stateManager.getTodayString(),
        content
      });
      stateManager.rewardXP(20); // journal entries reward higher XP
      this.showCelebration("Daily Journal Entry Saved! +20 XP");
    }

    stateManager.updateMissionsProgress();
    stateManager.checkAchievements();
    stateManager.saveState();
    this.closeModal("modal-add-journal");
    this.renderJournalEntries();
    this.renderDashboard();
  }

  editJournalEntry(id) {
    const entry = stateManager.state.journal.find(j => j.id === id);
    if (!entry) return;

    document.getElementById("journal-modal-title").innerText = "Edit Daily Journal";
    document.getElementById("journal-edit-id").value = entry.id;
    document.getElementById("journal-date-tag").innerText = `Date: ${new Date(entry.date).toLocaleDateString(undefined, { dateStyle: "long" })}`;
    document.getElementById("journal-input-content").value = entry.content;

    this.openModal("modal-add-journal");
  }

  deleteJournalEntry(id) {
    if (confirm("Are you sure you want to delete this journal entry?")) {
      stateManager.state.journal = stateManager.state.journal.filter(j => j.id !== id);
      stateManager.saveState();
      this.renderJournalEntries();
      this.renderDashboard();
    }
  }

  renderJournalEntries() {
    const container = document.getElementById("journal-entries-container");
    container.innerHTML = "";

    const sorted = [...stateManager.state.journal].sort((a, b) => new Date(b.date) - new Date(a.date));

    if (sorted.length === 0) {
      container.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--text-secondary);padding:20px;">No journal entries. Start writing in English daily to improve syntax flow and confidence!</p>`;
      return;
    }

    sorted.forEach(j => {
      const card = document.createElement("div");
      card.className = "journal-card";
      card.innerHTML = `
        <div class="journal-card-header">
          <span class="journal-date">${new Date(j.date).toLocaleDateString(undefined, { dateStyle: "long" })}</span>
          <div class="vocab-card-actions">
            <button class="edit-btn edit-journal-trigger">✏️</button>
            <button class="edit-btn delete-journal-trigger">🗑️</button>
          </div>
        </div>
        <p class="journal-card-body">${j.content}</p>
      `;

      card.querySelector(".edit-journal-trigger").onclick = () => this.editJournalEntry(j.id);
      card.querySelector(".delete-journal-trigger").onclick = () => this.deleteJournalEntry(j.id);

      container.appendChild(card);
    });
  }

  // ---------------- PRACTICE ARENA MINI EXERCISES ----------------
  startPracticeArena(mode) {
    this.practiceMode = mode;
    this.practiceScore = 0;
    this.currentPracticeIndex = 0;

    const playground = document.getElementById("practice-playground");
    playground.style.display = "block";
    playground.scrollIntoView({ behavior: "smooth" });

    // Update title
    const titles = { mcq: "Multiple Choice Quiz", fill: "Fill in the Blanks", match: "Word Matching", correction: "Sentence Correction" };
    document.getElementById("playground-mode-title").innerText = titles[mode] || "Mini Quiz";
    document.getElementById("playground-score").innerText = "Score: 0 / 3";

    this.loadPracticeQuestion();
  }

  loadPracticeQuestion() {
    const content = document.getElementById("playground-body-content");
    content.innerHTML = "";

    const submitBtn = document.getElementById("playground-submit-btn");
    submitBtn.style.display = "inline-flex";
    submitBtn.innerText = "Check Answer";

    if (this.currentPracticeIndex >= 3) {
      // Quiz Finished!
      content.innerHTML = `
        <div style="text-align: center; padding: 20px;">
          <h3 style="font-size: 1.5rem; margin-bottom: 10px;">Exercise Finished!</h3>
          <p style="font-size: 1.1rem; color: var(--text-secondary); margin-bottom: 20px;">You scored ${this.practiceScore} out of 3 correct answers.</p>
          <p style="font-size: 0.95rem; color: var(--success); font-weight: 700;">XP Earned: +${this.practiceScore * 5} XP</p>
        </div>
      `;
      submitBtn.innerText = "Close Playground";
      submitBtn.onclick = () => {
        document.getElementById("practice-playground").style.display = "none";
      };
      
      // Grant XP
      const xpEarned = this.practiceScore * 5;
      if (xpEarned > 0) {
        stateManager.state.stats.practiceXp = (stateManager.state.stats.practiceXp || 0) + xpEarned;
        stateManager.rewardXP(xpEarned);
        stateManager.updateChallengeProgress("practice", 1);
        this.showCelebration(`Completed practice arena! +${xpEarned} XP`);
      }
      return;
    }

    const bank = PRACTICE_EXERCISES[this.practiceMode];
    const qData = bank[Math.floor(Math.random() * bank.length)];

    if (this.practiceMode === "mcq") {
      content.innerHTML = `
        <div class="quiz-question">${qData.question}</div>
        <div class="quiz-options">
          ${qData.options.map((opt, i) => `
            <button class="quiz-option" data-idx="${i}">${opt}</button>
          `).join("")}
        </div>
      `;

      let selectedIndex = -1;
      const opts = content.querySelectorAll(".quiz-option");
      opts.forEach(btn => {
        btn.addEventListener("click", () => {
          opts.forEach(b => b.classList.remove("selected"));
          btn.classList.add("selected");
          selectedIndex = parseInt(btn.dataset.idx);
        });
      });

      submitBtn.onclick = () => {
        if (selectedIndex === -1) {
          alert("Please select an option first!");
          return;
        }

        // Grade
        opts.forEach(b => b.setAttribute("disabled", "true"));
        if (selectedIndex === qData.correct) {
          opts[selectedIndex].classList.add("correct");
          this.practiceScore++;
        } else {
          opts[selectedIndex].classList.add("incorrect");
          opts[qData.correct].classList.add("correct");
        }

        document.getElementById("playground-score").innerText = `Score: ${this.practiceScore} / 3`;
        this.currentPracticeIndex++;
        
        submitBtn.innerText = "Next Question";
        submitBtn.onclick = () => this.loadPracticeQuestion();
      };

    } else if (this.practiceMode === "fill") {
      content.innerHTML = `
        <div class="quiz-question">${qData.question}</div>
        <input type="text" id="playground-fill-input" placeholder="Type the single missing word here..." style="max-width:320px; margin-bottom:12px;">
      `;

      submitBtn.onclick = () => {
        const input = document.getElementById("playground-fill-input");
        const val = input.value.trim().toLowerCase();
        if (!val) {
          alert("Please enter your answer!");
          return;
        }

        input.setAttribute("disabled", "true");
        if (val === qData.answer.toLowerCase()) {
          input.style.borderColor = "var(--success)";
          input.style.backgroundColor = "var(--success-light)";
          this.practiceScore++;
        } else {
          input.style.borderColor = "var(--danger)";
          input.style.backgroundColor = "var(--danger-light)";
          
          const correctDisp = document.createElement("p");
          correctDisp.innerHTML = `Incorrect. Correct word: <strong style="color: var(--success);">${qData.answer}</strong>`;
          correctDisp.style.marginTop = "10px";
          content.appendChild(correctDisp);
        }

        document.getElementById("playground-score").innerText = `Score: ${this.practiceScore} / 3`;
        this.currentPracticeIndex++;
        
        submitBtn.innerText = "Next Question";
        submitBtn.onclick = () => this.loadPracticeQuestion();
      };

    } else if (this.practiceMode === "match") {
      // Pick 3 random matched pairs from matches
      const pairs = [];
      const temp = [...bank];
      for (let i = 0; i < 3; i++) {
        pairs.push(temp.splice(Math.floor(Math.random() * temp.length), 1)[0]);
      }

      const lefts = pairs.map(p => p.left).sort(() => Math.random() - 0.5);
      const rights = pairs.map(p => p.right).sort(() => Math.random() - 0.5);

      content.innerHTML = `
        <div class="quiz-question">Match the vocabulary words with their Hindi meanings:</div>
        <div class="matching-grid">
          <div class="matching-column" id="col-left">
            ${lefts.map(l => `<div class="matching-card" data-val="${l}">${l}</div>`).join("")}
          </div>
          <div class="matching-column" id="col-right">
            ${rights.map(r => `<div class="matching-card" data-val="${r}">${r}</div>`).join("")}
          </div>
        </div>
      `;

      let selectedLeft = null;
      let selectedRight = null;
      let matchesDone = 0;

      const leftCards = content.querySelectorAll("#col-left .matching-card");
      const rightCards = content.querySelectorAll("#col-right .matching-card");

      const checkMatch = () => {
        if (selectedLeft && selectedRight) {
          const lVal = selectedLeft.dataset.val;
          const rVal = selectedRight.dataset.val;
          const actualPair = pairs.find(p => p.left === lVal);

          if (actualPair && actualPair.right === rVal) {
            selectedLeft.classList.add("matched");
            selectedRight.classList.add("matched");
            matchesDone++;
          } else {
            selectedLeft.classList.remove("selected");
            selectedRight.classList.remove("selected");
          }

          selectedLeft = null;
          selectedRight = null;

          if (matchesDone === 3) {
            this.practiceScore = 3;
            document.getElementById("playground-score").innerText = `Score: ${this.practiceScore} / 3`;
            this.currentPracticeIndex = 3; // End Game directly on matching complete
            submitBtn.innerText = "Complete Game";
            submitBtn.onclick = () => this.loadPracticeQuestion();
          }
        }
      };

      leftCards.forEach(c => {
        c.addEventListener("click", () => {
          if (c.classList.contains("matched")) return;
          leftCards.forEach(l => l.classList.remove("selected"));
          c.classList.add("selected");
          selectedLeft = c;
          checkMatch();
        });
      });

      rightCards.forEach(c => {
        c.addEventListener("click", () => {
          if (c.classList.contains("matched")) return;
          rightCards.forEach(r => r.classList.remove("selected"));
          c.classList.add("selected");
          selectedRight = c;
          checkMatch();
        });
      });

      // No manual submit needed, matched automatically
      submitBtn.style.display = "none";

    } else if (this.practiceMode === "correction") {
      content.innerHTML = `
        <div class="quiz-question">Correct the grammar in the sentence below:</div>
        <p style="text-decoration: line-through; color: var(--danger); font-size: 1.1rem; margin-bottom: 12px;">"${qData.wrong}"</p>
        <input type="text" id="playground-correction-input" placeholder="Rewrite the correct sentence..." style="margin-bottom:12px;">
      `;

      submitBtn.onclick = () => {
        const input = document.getElementById("playground-correction-input");
        const val = input.value.trim().replace(/\s+/g, ' ').replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
        const cleanRight = qData.right.replace(/\s+/g, ' ').replace(/[.,\/#!$%\^&\*;:{}=\-_`~()]/g,"");
        
        if (!val) {
          alert("Please enter a correction!");
          return;
        }

        input.setAttribute("disabled", "true");
        if (val.toLowerCase() === cleanRight.toLowerCase()) {
          input.style.borderColor = "var(--success)";
          input.style.backgroundColor = "var(--success-light)";
          this.practiceScore++;
        } else {
          input.style.borderColor = "var(--danger)";
          input.style.backgroundColor = "var(--danger-light)";
          
          const correctDisp = document.createElement("p");
          correctDisp.innerHTML = `Incorrect. Correct sentence: <strong style="color: var(--success);">${qData.right}</strong>`;
          correctDisp.style.marginTop = "10px";
          content.appendChild(correctDisp);
        }

        document.getElementById("playground-score").innerText = `Score: ${this.practiceScore} / 3`;
        this.currentPracticeIndex++;
        
        submitBtn.innerText = "Next Question";
        submitBtn.onclick = () => this.loadPracticeQuestion();
      };
    }
  }

  // ---------------- ANALYTICS VIEWS & CHARTS ----------------
  renderAnalytics() {
    this.renderHeatmap();
    this.renderWeeklyChart();
    this.renderConsistencyBars();
    this.renderEstimator();
    this.renderAchievementsGrid();
  }

  renderHeatmap() {
    const grid = document.getElementById("activity-heatmap");
    grid.innerHTML = "";
    
    // Create 18 weeks of GitHub style squares (18 weeks * 7 days = 126 squares)
    const totalDays = 126;
    const today = new Date();
    const dateList = [];

    // Calculate dates backwards
    for (let i = totalDays - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(today.getDate() - i);
      dateList.push(d);
    }

    // Render month labels in the header
    const monthsHeadings = document.getElementById("heatmap-month-headings");
    monthsHeadings.innerHTML = "";
    
    // Pick month label names from the date ranges
    let lastMonthName = "";
    const segments = Math.floor(totalDays / 21);
    for (let i = 0; i < 6; i++) {
      const targetDate = dateList[i * 21];
      const name = targetDate.toLocaleString(undefined, { month: "short" });
      const span = document.createElement("span");
      span.innerText = name;
      monthsHeadings.appendChild(span);
    }

    // Populate squares
    dateList.forEach(date => {
      const yyyy = date.getFullYear();
      const mm = String(date.getMonth() + 1).padStart(2, '0');
      const dd = String(date.getDate()).padStart(2, '0');
      const key = `${yyyy}-${mm}-${dd}`;

      // Check checklist achievements on this day
      let tasksDone = 0;
      let dayXp = 0;

      const record = stateManager.state.dailyHistory[key];
      if (record) {
        tasksDone = record.tasksCompleted || 0;
        dayXp = record.xpEarned || 0;
      } else if (key === stateManager.getTodayString()) {
        // Today's current live stats
        Object.values(stateManager.state.checklist).forEach(v => { if (v) tasksDone++; });
        dayXp = stateManager.calculateDayXpEarned(stateManager.state.checklist);
      }

      // Determine activity shade level
      let level = 0;
      if (tasksDone > 0) {
        if (tasksDone <= 2) level = 1;
        else if (tasksDone <= 5) level = 2;
        else if (tasksDone <= 8) level = 3;
        else level = 4;
      }

      const cell = document.createElement("div");
      cell.className = `heatmap-cell lvl-${level}`;
      
      const formattedDate = date.toLocaleDateString(undefined, { dateStyle: "medium" });
      cell.setAttribute("title", `${formattedDate}: ${tasksDone} tasks completed, +${dayXp} XP`);

      grid.appendChild(cell);
    });
  }

  renderWeeklyChart() {
    const container = document.getElementById("weekly-chart-container");
    container.innerHTML = "";

    // Find dates for the current week starting from Monday
    const today = new Date();
    const currentDay = today.getDay(); // 0 is Sunday, 1 is Monday...
    const mondayOffset = currentDay === 0 ? -6 : 1 - currentDay;
    
    const monday = new Date();
    monday.setDate(today.getDate() + mondayOffset);

    const weekdays = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    const completions = [];

    for (let i = 0; i < 7; i++) {
      const d = new Date(monday);
      d.setDate(monday.getDate() + i);
      
      const yyyy = d.getFullYear();
      const mm = String(d.getMonth() + 1).padStart(2, '0');
      const dd = String(d.getDate()).padStart(2, '0');
      const key = `${yyyy}-${mm}-${dd}`;

      let completed = 0;
      const hist = stateManager.state.dailyHistory[key];
      if (hist) {
        completed = hist.tasksCompleted || 0;
      } else if (key === stateManager.getTodayString()) {
        Object.values(stateManager.state.checklist).forEach(v => { if (v) completed++; });
      }

      completions.push(completed);
    }

    // Render as a clean inline SVG chart
    const svgWidth = 320;
    const svgHeight = 200;
    const padding = 30;
    const chartWidth = svgWidth - padding * 2;
    const chartHeight = svgHeight - padding * 2;
    const barWidth = 24;
    const maxVal = 10; // 10 tasks in checklist

    let barsSvg = "";
    completions.forEach((val, i) => {
      const colX = padding + (chartWidth / 7) * i + (chartWidth / 7 - barWidth) / 2;
      const heightPercent = val / maxVal;
      const barHeight = Math.max(4, chartHeight * heightPercent);
      const colY = padding + chartHeight - barHeight;

      // Draw SVG bars
      barsSvg += `
        <rect class="chart-bar-rect" x="${colX}" y="${colY}" width="${barWidth}" height="${barHeight}" />
        <text class="chart-text-value" x="${colX + barWidth/2}" y="${colY - 6}">${val}</text>
        <text class="chart-text-label" x="${colX + barWidth/2}" y="${padding + chartHeight + 14}">${weekdays[i]}</text>
      `;
    });

    const isDark = stateManager.state.settings.theme === "dark";
    const gridColor = isDark ? "rgba(255,255,255,0.1)" : "rgba(0,0,0,0.1)";

    container.innerHTML = `
      <svg width="100%" height="100%" viewBox="0 0 ${svgWidth} ${svgHeight}" preserveAspectRatio="xMidYMid meet" class="svg-chart-container">
        <!-- Horizontal grid line at max -->
        <line x1="${padding}" y1="${padding}" x2="${svgWidth - padding}" y2="${padding}" stroke="${gridColor}" stroke-dasharray="3,3" />
        <line x1="${padding}" y1="${padding + chartHeight/2}" x2="${svgWidth - padding}" y2="${padding + chartHeight/2}" stroke="${gridColor}" stroke-dasharray="3,3" />
        
        <!-- Bottom Axis line -->
        <line class="chart-axis-line" x1="${padding}" y1="${padding + chartHeight}" x2="${svgWidth - padding}" y2="${padding + chartHeight}" />
        
        ${barsSvg}
      </svg>
    `;
  }

  renderConsistencyBars() {
    const list = document.getElementById("habits-consistency-list");
    list.innerHTML = "";

    // Consistency score is percentage of check days in history where habit was active
    const habits = [
      { key: "vocabulary", name: "Vocabulary" },
      { key: "speaking", name: "Speaking Coach" },
      { key: "listening", name: "Listening Practice" },
      { key: "reading", name: "Reading Habit" },
      { key: "writing", name: "Writing logs" }
    ];

    const totalDaysRecorded = Object.keys(stateManager.state.dailyHistory).length + 1; // plus today

    habits.forEach(h => {
      let daysChecked = 0;
      
      // History checks
      Object.values(stateManager.state.dailyHistory).forEach(record => {
        if (record.checklistState && record.checklistState[h.key]) daysChecked++;
      });

      // Today check
      if (stateManager.state.checklist[h.key]) daysChecked++;

      const pct = Math.round((daysChecked / totalDaysRecorded) * 100);

      const item = document.createElement("div");
      item.className = "consistency-bar-item";
      item.innerHTML = `
        <div class="consistency-bar-info">
          <span>${h.name}</span>
          <span>${pct}%</span>
        </div>
        <div class="progress-bar-container">
          <div class="progress-bar-fill consistency-bar-fill-green" style="width: ${pct}%;"></div>
        </div>
      `;
      list.appendChild(item);
    });
  }

  calculateOverallConsistency() {
    const listKeys = ["speaking", "listening", "reading", "writing", "vocabulary"];
    const history = stateManager.state.dailyHistory;
    const totalDays = Object.keys(history).length + 1; // plus today

    let hits = 0;
    Object.values(history).forEach(record => {
      if (record.checklistState) {
        listKeys.forEach(k => {
          if (record.checklistState[k]) hits++;
        });
      }
    });

    // Today's counts
    listKeys.forEach(k => {
      if (stateManager.state.checklist[k]) hits++;
    });

    const totalPossibleHits = totalDays * listKeys.length;
    return totalPossibleHits > 0 ? Math.round((hits / totalPossibleHits) * 100) : 0;
  }

  renderEstimator() {
    const stats = stateManager.state.stats;
    const totalDays = stats.totalDaysStudied || 1;

    // Estimate parameters
    document.getElementById("summary-study-days").innerText = `${totalDays} days`;

    // Completion percentage calculation
    let totalPossibleTasks = totalDays * 10;
    let completedCount = stats.totalTasksCompleted;
    const avgRate = totalPossibleTasks > 0 ? Math.round((completedCount / totalPossibleTasks) * 100) : 0;
    document.getElementById("summary-completion-rate").innerText = `${avgRate}%`;
    document.getElementById("summary-monthly-xp").innerText = `${stats.totalXp} XP`;

    // English Fluency Index out of 100
    const score = this.calculateFluencyScore();
    document.getElementById("summary-fluency-index").innerText = `${score} / 100`;
    document.getElementById("personal-fluency-score").innerHTML = `${score} <small>/ 100</small>`;

    // Fluency Rating Text
    let rating = "Beginner Explorer";
    let message = "Start practicing daily speaking and save words in the Vault to boost your English score!";
    
    if (score >= 90) {
      rating = "English Master 🏆";
      message = "At your current pace, you have reached native communication equivalence. Keep it up!";
    } else if (score >= 75) {
      rating = "Fluent Speaker 🗣️";
      message = "You can communicate smoothly in placement interviews. Continue vocabulary additions.";
    } else if (score >= 50) {
      rating = "Intermediate Communicator 🎯";
      message = "At your current pace, you may reach 3000+ practical English words within 6 months.";
    } else if (score >= 25) {
      rating = "Basic Speaker 📖";
      message = "At your current pace, you will reach business vocabulary competence in 9-12 months.";
    }

    document.getElementById("fluency-rating").innerText = rating;
    document.getElementById("fluency-estimate-time").innerText = message;

    // Small progress indicators
    const vocabCap = Math.min(100, (stateManager.state.vocabulary.length / 50) * 100);
    document.getElementById("progress-fluency-vocab").style.width = `${vocabCap}%`;

    const consistencyScore = this.calculateOverallConsistency();
    document.getElementById("progress-fluency-consistency").style.width = `${consistencyScore}%`;
  }

  calculateFluencyScore() {
    // Score components:
    // 1. Vocabulary Vault count (up to 40 points, max at 100 words)
    // 2. Average checklist completion (up to 30 points)
    // 3. Speaking Practice total minutes (up to 30 points, max at 200 minutes)
    const vocabPoints = Math.min(40, (stateManager.state.vocabulary.length / 100) * 40);
    
    const totalDays = stateManager.state.stats.totalDaysStudied || 1;
    const compRate = stateManager.state.stats.totalTasksCompleted / (totalDays * 10);
    const compPoints = Math.min(30, compRate * 30);

    const totalSpeaking = stateManager.calculateTotalSpeakingMinutes();
    const speakPoints = Math.min(30, (totalSpeaking / 200) * 30);

    return Math.round(vocabPoints + compPoints + speakPoints);
  }

  renderAchievementsGrid() {
    const container = document.getElementById("achievements-badges-container");
    container.innerHTML = "";

    const unlocked = stateManager.state.unlockedAchievements;

    ACHIEVEMENTS_LIST.forEach(ach => {
      const isUnlocked = unlocked.includes(ach.id);
      
      const badge = document.createElement("div");
      badge.className = `achievement-badge-card ${isUnlocked ? "unlocked" : ""}`;
      badge.innerHTML = `
        <div class="badge-medal-icon">${ach.icon}</div>
        <span class="badge-name">${ach.name}</span>
        <span class="badge-desc">${ach.desc}</span>
      `;
      container.appendChild(badge);
    });
  }

  // ---------------- JSON BACKUP RESTORE ----------------
  exportStateData() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(stateManager.state));
    const dlAnchorElem = document.createElement("a");
    dlAnchorElem.setAttribute("href", dataStr);
    
    const todayStr = stateManager.getTodayString();
    dlAnchorElem.setAttribute("download", `raj_english_tracker_backup_${todayStr}.json`);
    dlAnchorElem.click();
  }

  importStateData(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const parsed = JSON.parse(e.target.result);
        if (parsed.version && parsed.stats) {
          stateManager.state = parsed;
          stateManager.saveState();
          alert("English Growth Tracker data restored successfully!");
          window.location.reload();
        } else {
          alert("Invalid backup file format. Restore failed.");
        }
      } catch (err) {
        alert("Failed reading JSON file. Check if files are corrupted.");
      }
    };
    reader.readAsText(file);
  }
}

// 4. Initializer Hook
let stateManager;
let ui;

document.addEventListener("DOMContentLoaded", () => {
  stateManager = new StateManager();
  ui = new UIManager();
  ui.init();
});
