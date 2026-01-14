/**
 * TOURNAMENT DATA CONFIGURATION
 * 
 * EDITING INSTRUCTIONS:
 * 
 * 1. TEAMS:
 *    - To add/edit a team, modify the 'TEAMS' array.
 *    - Each team has: id, name, manager, flag, and a list of players.
 *    - 'players' is a simple array of strings (names).
 * 
 * 2. MATCHES & SCHEDULE:
 *    - To add/edit a match, modify the 'MATCHES' array.
 *    - 'teamA' and 'teamB' should match the 'id' of the Team in the TEAMS array.
 *    - 'date': Format MM/DD/YYYY or any readable format.
 *    - 'score': "GoalsA-GoalsB" (e.g. "2-1"). Use "`" prefix if using the bracket logic (legacy) or just string if updated. 
 *       (Note: The app legacy CSV parser expected "`" for score start, we will clean that up here to just be "2-1")
 * 
 * 3. EVENTS (Cards, Goals):
 *    - Add an 'events' array to a match object to show details.
 *    - Event format: { type: 'goal' | 'yellow' | 'red', player: 'Player Name', time: '12"' }
 */

export const TEAMS = [
    {
        id: 1,
        name: "Paralokham",
        manager: "Kuttan",
        group: "A",
        flag: "https://www.countryflags.com/wp-content/uploads/germany-flag-png-large.png",
        players: ["Sebil", "Habeen", "Arun Prakash", "Arun vellodan", "Sree hari", "Jalal", "Majeed", "Sourav"]
    },
    {
        id: 2,
        name: "FC ESTADIO",
        manager: "Nishab",
        group: "A",
        flag: "https://upload.wikimedia.org/wikipedia/commons/4/49/Flag_of_Scotland_Pantone300.png",
        players: ["Shahsad", "Naveen", "Sarath", "Abhinav (gk)", "Sudev", "Ameen", "Alan", "Achuth"]
    },
    {
        id: 3,
        name: "VÀLHÀLLÀ FC",
        manager: "Ashwin",
        group: "A",
        flag: "https://cdn.britannica.com/55/1455-004-5897143C/Flag-Hungary.jpg",
        players: ["1. Abhijith", "2. Abhay", "3. Amen", "4. Hamdan", "5. Midhun", "6. Naveen", "7. Kasinath", "8. Sarath"]
    },
    {
        id: 4,
        name: "Galactico fc",
        manager: "Ashil",
        group: "A",
        flag: "https://content.app-sources.com/s/39330979433008693/uploads/store/Switzerland-flag-1-5957046.jpg",
        players: ["Shehin", "Naheem", "Adhinath", "Darshan", "Saufan", "Aswin", "Neel", "Sreyas"]
    },
    {
        id: 5,
        name: "ASTON FC",
        manager: "Anugrah",
        group: "B",
        flag: "https://www.countryflags.com/wp-content/uploads/spain-flag-png-large.png",
        players: [". Midhun", ". Abhinand", ". Abhijith", ". Anoop", ". Abhiram", ". Udhith", ". Amar", ". Farzin"]
    },
    {
        id: 6,
        name: "FC MANAKKAL",
        manager: "ADHIL",
        group: "B",
        flag: "https://shop.flagfactory.bg/image/cache/catalog/products/flags/national/png/croatia-600x360h.png",
        players: ["1.Pavan", "2. Arjun", "3. Naveen", "4. Rizwan", "5. Afeed", "6. Joel", "7. Naheel"]
    },
    {
        id: 7,
        name: "Arakkal",
        manager: "Sahad",
        group: "B",
        flag: "https://www.countryflags.com/wp-content/uploads/italy-flag-png-large.png",
        players: ["Shahbad", "Rishil", "Basith", "Adhil", "Fazan", "Krishnan", "Binhas", "Fadeen"]
    },
    {
        id: 8,
        name: "FC HALA",
        manager: "Rohit",
        group: "B",
        flag: "https://www.countryflags.com/wp-content/uploads/albania-flag-png-large.png",
        players: ["Yamin", "Krish", "Dhanush", "Juman", "Emad (GK)", "Nivedh", "Shafin", "Irshad"]
    },
    {
        id: 9,
        name: "EN FUEGO FC",
        manager: "Adityan",
        group: "C",
        flag: "https://www.countryflags.com/wp-content/uploads/slovenia-flag-png-large.png",
        players: ["Goutham", "Hari", "Deon (gk)", "Sreeraj", "Devan", "Vyshnav", "Snehith", "Prapanch"]
    },
    {
        id: 10,
        name: "Vadakkan Fc",
        manager: "Nazal",
        group: "C",
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/9c/Flag_of_Denmark.svg/512px-Flag_of_Denmark.svg.png",
        players: ["1.Dinesh(Gk)", "2.Maadhav", "3.Ramzan", "4.Farshan", "5.Vishnu", "6.Amarnath", "7.Jasim Cs", "8.Adhil"]
    },
    {
        id: 11,
        name: "Fc BattalionX",
        manager: "Ajith raj",
        group: "C",
        flag: "https://www.countryflags.com/wp-content/uploads/serbia-flag-png-large.png",
        players: ["Amal", "Jasir", "Shyam", "Vishnu", "Hanif", "Kamal", "Akhil", "Mridul(gk)"]
    },
    {
        id: 12,
        name: "Team-Kurishingal",
        manager: "Sourav",
        group: "C",
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/be/Flag_of_England.svg/1280px-Flag_of_England.svg.png",
        players: ["1.Aakash", "2.Goutam", "3.Nandish", "4.Abhinav vs", "5.Aru ben", "6.Abhinav J", "7.Abhinav m", "8.Aswin(gk)"]
    },
    {
        id: 13,
        name: "FC MECHHZICO",
        manager: "Govind",
        group: "D",
        flag: "https://www.countryflags.com/wp-content/uploads/poland-flag-png-large.png",
        players: [". Kashi (gk)", ". Aflal", ". Hadi", ". Abhinav", ". Niranjan", ". Ravi", ". Amarjith", ". Abiyan"]
    },
    {
        id: 14,
        name: "no name",
        manager: "Riyas",
        group: "D",
        flag: "https://www.countryflags.com/wp-content/uploads/netherlands-flag-png-large.png",
        players: ["Ahmed", "Afreen", "Abhinav", "Althaf", "Vishnu", "Sanjay", "Vishwajith", "Sreejith"]
    },
    {
        id: 15,
        name: "Palazhi",
        manager: "Jyothis",
        group: "D",
        flag: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Flag_of_Austria.svg/800px-Flag_of_Austria.svg.png?20220412141234",
        players: ["Shijas", "Abay", "Nabhan", "Rejith", "Ferdin", "Suhaib", "Hanas", "Shaheem"]
    },
    {
        id: 16,
        name: "Kahalam",
        manager: "ashkar",
        group: "D",
        flag: "https://www.countryflags.com/wp-content/uploads/france-flag-png-large.png",
        players: ["karthik", "muruga", "anugrah", "eibel", "alfred", "goutham", "girik", "stephin"]
    },
    // Placeholders for remaining teams to complete 24
    ...Array.from({ length: 8 }, (_, i) => ({
        id: 17 + i,
        name: `Team ${17 + i}`,
        manager: `Manager ${17 + i}`,
        group: i < 4 ? 'E' : 'F',
        flag: "",
        players: Array.from({ length: 8 }, (_, j) => `Player ${j + 1}`)
    }))
];

export const MATCHES = [
    // --- SAMPLE ROUND OF 24 (INITIAL) MATCHES ---
    // Update dates and scores here.
    { id: "1", ATeamID: 1, BTeamID: 2, Date: "6/16/2024", Score: "`5-1", Order: 1, events: [{ type: 'goal', player: 'Sebil', time: '12"' }, { type: 'yellow', player: 'Habeen', time: '41"' }] },
    { id: "2", ATeamID: 3, BTeamID: 4, Date: "6/16/2024", Score: "`1-3", Order: 2 },
    { id: "3", ATeamID: 5, BTeamID: 6, Date: "6/16/2024", Score: "`3-0", Order: 3 },
    { id: "4", ATeamID: 7, BTeamID: 8, Date: "6/16/2024", Score: "`2-1", Order: 4 },
    { id: "5", ATeamID: 13, BTeamID: 14, Date: "6/16/2024", Score: "`1-2", Order: 5 },
    { id: "6", ATeamID: 11, BTeamID: 12, Date: "6/16/2024", Score: "`0-1", Order: 6 },
    { id: "7", ATeamID: 9, BTeamID: 10, Date: "6/16/2024", Score: "`1-1", Order: 7 },
    { id: "8", ATeamID: 19, BTeamID: 20, Date: "6/17/2024", Score: "`3-0", Order: 8 },
    { id: "9", ATeamID: 15, BTeamID: 16, Date: "6/17/2024", Score: "`0-1", Order: 9 },
    { id: "10", ATeamID: 17, BTeamID: 18, Date: "6/17/2024", Score: "`0-1", Order: 10 },
    { id: "11", ATeamID: 21, BTeamID: 22, Date: "6/18/2024", Score: "`3-1", Order: 11 },
    { id: "12", ATeamID: 23, BTeamID: 24, Date: "6/18/2024", Score: "`2-1", Order: 12 },

    // --- KNOCKOUT STAGES (Round of 16, Quarter, Semi, Final) ---
    // R16 Matches (Total 8 matches). Dates: June 29 - July 2
    { id: "37", ATeamID: 4, BTeamID: 7, Date: "6/29/2024", Score: "`2-0", Order: 8 },
    { id: "38", ATeamID: 1, BTeamID: 10, Date: "6/29/2024", Score: "`2-0", Order: 2 },
    { id: "39", ATeamID: 12, BTeamID: 18, Date: "6/30/2024", Score: "`2-1", Order: 7 },
    { id: "40", ATeamID: 5, BTeamID: 22, Date: "6/30/2024", Score: "`4-1", Order: 1 },
    { id: "41", ATeamID: 16, BTeamID: 17, Date: "7/1/2024", Score: "`1-0", Order: 4 },
    { id: "42", ATeamID: 23, BTeamID: 9, Date: "7/1/2024", Score: "`0(3)-0(0)", Order: 3 },
    { id: "43", ATeamID: 19, BTeamID: 14, Date: "7/2/2024", Score: "`0-3", Order: 5 },
    { id: "44", ATeamID: 15, BTeamID: 21, Date: "7/2/2024", Score: "`1-2", Order: 6 },

    // Quarter-Finals (4 matches). Dates: July 5-6
    { id: "45", ATeamID: 5, BTeamID: 1, Date: "7/5/2024", Score: "`2-1", Order: 1 },
    { id: "46", ATeamID: 23, BTeamID: 16, Date: "7/5/2024", Score: "`0(3)-0(5)", Order: 2 },
    { id: "47", ATeamID: 12, BTeamID: 4, Date: "7/6/2024", Score: "`1(5)-1(3)", Order: 4 },
    { id: "48", ATeamID: 14, BTeamID: 21, Date: "7/6/2024", Score: "`2-1", Order: 3 },

    // Semi-Finals (2 matches). Dates: July 9-10
    { id: "49", ATeamID: 5, BTeamID: 16, Date: "7/9/2024", Score: "`2-1", Order: 1 },
    { id: "50", ATeamID: 14, BTeamID: 12, Date: "7/10/2024", Score: "`1-2", Order: 2 },

    // Final (1 match). Date: July 14
    { id: "51", ATeamID: 5, BTeamID: 12, Date: "7/14/2024", Score: "`2-1", Order: 1 }
];
