// Enhanced Bank Outreach Tracker - Full Automation System

// Follow-up timing (in days)
const FOLLOW_UP_TIMING = {
    1: 5,  // Email 1 → Email 2: 5 days
    2: 7,  // Email 2 → Email 3: 7 days
    3: 7   // Email 3 → Email 4: 7 days
};

const banks = [
    {
        "id": 1,
        "name": "Regions Bank",
        "url": "https://www.regionsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Candy Moore",
            "title": "Head of Community Development",
            "email": "candy.moore@regions.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@regionsbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 2,
        "name": "Truist Financial",
        "url": "https://www.truistfinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Anthony L. Weekly",
            "title": "EVP Chief CRA Officer",
            "email": "anthony.weekly@truist.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@truistfinancial.com",
            "type": "Department Email"
        }
    },
    {
        "id": 3,
        "name": "Fifth Third Bank",
        "url": "https://www.fifththirdbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Alexandria Porter",
            "title": "Community Development Lending Director",
            "email": "alexandria.porter@53.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@fifththirdbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 4,
        "name": "KeyBank",
        "url": "https://www.keybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "David Schneider",
            "title": "SVP Director Community Development",
            "email": "david.schneider@key.com",
            "source": "Bank Website",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@keybank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 5,
        "name": "M&T Bank",
        "url": "https://www.mtbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Gary Fusco",
            "title": "SVP Community Development",
            "email": "gary.fusco@mtb.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@mtbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 6,
        "name": "Citizens Financial",
        "url": "https://www.citizensfinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Amy Obenhofer",
            "title": "Director Community Development",
            "email": "amy.obenhofer@citizensbank.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@citizensfinancial.com",
            "type": "Department Email"
        }
    },
    {
        "id": 7,
        "name": "Huntington Bank",
        "url": "https://www.huntingtonbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Eric C. Stachler",
            "title": "Community Development Officer",
            "email": "eric.stachler@huntington.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@huntingtonbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 8,
        "name": "PNC Bank",
        "url": "https://www.pncbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Michele Byrd Robinson",
            "title": "VP Community Development Officer",
            "email": "michele.robinson@pnc.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@pncbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 9,
        "name": "U.S. Bank",
        "url": "https://www.u.s.bank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Laura Vowell",
            "title": "Managing Director Community Finance",
            "email": "laura.vowell@usbank.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@u.s.bank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 10,
        "name": "Wells Fargo",
        "url": "https://www.wellsfargo.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Stephen Briggs",
            "title": "Executive Director Community Relations",
            "email": "stephen.briggs@wellsfargo.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@wellsfargo.com",
            "type": "Department Email"
        }
    },
    {
        "id": 11,
        "name": "Bank of America",
        "url": "https://www.bankofamerica.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Priya RoyChowdhury",
            "title": "VP NYC Community Relations",
            "email": "priya.roychowdhury@bofa.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@bankofamerica.com",
            "type": "Department Email"
        }
    },
    {
        "id": 12,
        "name": "JPMorgan Chase",
        "url": "https://www.jpmorganchase.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Seema Hingorani",
            "title": "Head of Community Development Banking",
            "email": "seema.hingorani@jpmchase.com",
            "source": "Press Release",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@jpmorganchase.com",
            "type": "Department Email"
        }
    },
    {
        "id": 13,
        "name": "TD Bank",
        "url": "https://www.tdbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Will Richter",
            "title": "VP Senior Relationship Manager",
            "email": "will.richter@td.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@tdbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 14,
        "name": "BMO Harris",
        "url": "https://www.bmoharris.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": true,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Renee Stagno",
            "title": "Business & Community Development",
            "email": "renee.stagno@bmo.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@bmoharris.com",
            "type": "Department Email"
        }
    },
    {
        "id": 15,
        "name": "Associated Bank",
        "url": "https://www.associatedbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "LaDonna Reed",
            "title": "SVP Director Community Accountability",
            "email": "ladonna.reed@associatedbank.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@associatedbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 16,
        "name": "Commerce Bank",
        "url": "https://www.commercebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Jackie Loya-Torres",
            "title": "Manager CRA Community Development",
            "email": "jackie.loya-torres@commercebank.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@commercebank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 17,
        "name": "First Horizon Bank",
        "url": "https://www.firsthorizonbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Ken Crenshaw",
            "title": "SVP Head of CRA",
            "email": "ken.crenshaw@firsthorizon.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@firsthorizonbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 18,
        "name": "Synovus Bank",
        "url": "https://www.synovusbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": true,
        "primaryContact": {
            "name": "Natalie Parker",
            "title": "Director of CRA & Community Development",
            "email": "natalie.parker@synovus.com",
            "source": "LinkedIn",
            "type": "Real Person"
        },
        "backupContact": {
            "email": "partnerships@synovusbank.com",
            "type": "Department Email"
        }
    },
    {
        "id": 19,
        "name": "BancorpSouth",
        "url": "https://www.bancorpsouth.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bancorpsouth.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 20,
        "name": "Hancock Whitney",
        "url": "https://www.hancockwhitney.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@hancockwhitney.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 21,
        "name": "Old National Bank",
        "url": "https://www.oldnationalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@oldnationalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 22,
        "name": "Cullen/Frost Bank",
        "url": "https://www.cullen/frostbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cullen/frostbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 23,
        "name": "BOK Financial",
        "url": "https://www.bokfinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bokfinancial.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 24,
        "name": "Valley National Bank",
        "url": "https://www.valleynationalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@valleynationalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 25,
        "name": "Webster Bank",
        "url": "https://www.websterbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@websterbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 26,
        "name": "FirstBank",
        "url": "https://www.firstbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 27,
        "name": "Pinnacle Financial",
        "url": "https://www.pinnaclefinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@pinnaclefinancial.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 28,
        "name": "Umpqua Bank",
        "url": "https://www.umpquabank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@umpquabank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 29,
        "name": "BankUnited",
        "url": "https://www.bankunited.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankunited.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 30,
        "name": "Simmons Bank",
        "url": "https://www.simmonsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@simmonsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 31,
        "name": "Ameris Bank",
        "url": "https://www.amerisbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@amerisbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 32,
        "name": "Renasant Bank",
        "url": "https://www.renasantbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@renasantbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 33,
        "name": "Customers Bank",
        "url": "https://www.customersbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@customersbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 34,
        "name": "Popular Bank",
        "url": "https://www.popularbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@popularbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 35,
        "name": "FirstBank Puerto Rico",
        "url": "https://www.firstbankpuertorico.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstbankpuertorico.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 36,
        "name": "Fulton Bank",
        "url": "https://www.fultonbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@fultonbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 37,
        "name": "First Citizens Bank",
        "url": "https://www.firstcitizensbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstcitizensbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 38,
        "name": "Wintrust Financial",
        "url": "https://www.wintrustfinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@wintrustfinancial.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 39,
        "name": "Texas Capital Bank",
        "url": "https://www.texascapitalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@texascapitalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 40,
        "name": "Eastern Bank",
        "url": "https://www.easternbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@easternbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 41,
        "name": "Home BancShares",
        "url": "https://www.homebancshares.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@homebancshares.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 42,
        "name": "Glacier Bancorp",
        "url": "https://www.glacierbancorp.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@glacierbancorp.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 43,
        "name": "Banner Bank",
        "url": "https://www.bannerbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bannerbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 44,
        "name": "UMB Financial",
        "url": "https://www.umbfinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@umbfinancial.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 45,
        "name": "Prosperity Bank",
        "url": "https://www.prosperitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@prosperitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 46,
        "name": "South State Bank",
        "url": "https://www.southstatebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@southstatebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 47,
        "name": "Atlantic Union Bank",
        "url": "https://www.atlanticunionbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@atlanticunionbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 48,
        "name": "First Interstate Bank",
        "url": "https://www.firstinterstatebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstinterstatebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 49,
        "name": "Cadence Bank",
        "url": "https://www.cadencebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cadencebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 50,
        "name": "Western Alliance",
        "url": "https://www.westernalliance.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@westernalliance.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 51,
        "name": "Pacific Premier",
        "url": "https://www.pacificpremier.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@pacificpremier.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 52,
        "name": "Comerica Bank",
        "url": "https://www.comericabank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@comericabank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 53,
        "name": "Zions Bank",
        "url": "https://www.zionsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@zionsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 54,
        "name": "Columbia Bank",
        "url": "https://www.columbiabank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@columbiabank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 55,
        "name": "HomeStreet Bank",
        "url": "https://www.homestreetbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@homestreetbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 56,
        "name": "ServisFirst Bank",
        "url": "https://www.servisfirstbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@servisfirstbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 57,
        "name": "Trustmark",
        "url": "https://www.trustmark.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@trustmark.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 58,
        "name": "Hope Bancorp",
        "url": "https://www.hopebancorp.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@hopebancorp.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 59,
        "name": "East West Bank",
        "url": "https://www.eastwestbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@eastwestbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 60,
        "name": "Cathay Bank",
        "url": "https://www.cathaybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cathaybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 61,
        "name": "First Hawaiian Bank",
        "url": "https://www.firsthawaiianbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firsthawaiianbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 62,
        "name": "Bank of Hawaii",
        "url": "https://www.bankofhawaii.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofhawaii.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 63,
        "name": "Central Pacific Bank",
        "url": "https://www.centralpacificbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centralpacificbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 64,
        "name": "American Savings Bank",
        "url": "https://www.americansavingsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@americansavingsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 65,
        "name": "PacWest Bancorp",
        "url": "https://www.pacwestbancorp.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@pacwestbancorp.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 66,
        "name": "CVB Financial",
        "url": "https://www.cvbfinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cvbfinancial.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 67,
        "name": "Banc of California",
        "url": "https://www.bancofcalifornia.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bancofcalifornia.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 68,
        "name": "Bank of Colorado",
        "url": "https://www.bankofcolorado.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofcolorado.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 69,
        "name": "Bank of Commerce ID",
        "url": "https://www.bankofcommerceid.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofcommerceid.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 70,
        "name": "Bank of Dickson",
        "url": "https://www.bankofdickson.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofdickson.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 71,
        "name": "Bank of Fayette County",
        "url": "https://www.bankoffayettecounty.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankoffayettecounty.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 72,
        "name": "Bank of Idaho",
        "url": "https://www.bankofidaho.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofidaho.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 73,
        "name": "Bank of Jackson Hole",
        "url": "https://www.bankofjacksonhole.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofjacksonhole.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 74,
        "name": "Bank of Marinette",
        "url": "https://www.bankofmarinette.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofmarinette.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 75,
        "name": "Bank of Ocean City",
        "url": "https://www.bankofoceancity.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofoceancity.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 76,
        "name": "Bank of San Juans",
        "url": "https://www.bankofsanjuans.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofsanjuans.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 77,
        "name": "Bank of South Carolina",
        "url": "https://www.bankofsouthcarolina.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofsouthcarolina.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 78,
        "name": "Bank of Stockton",
        "url": "https://www.bankofstockton.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofstockton.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 79,
        "name": "Bank of the Sierra",
        "url": "https://www.bankofthesierra.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofthesierra.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 80,
        "name": "Bank of Utah",
        "url": "https://www.bankofutah.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofutah.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 81,
        "name": "Bank of Wisconsin Dells",
        "url": "https://www.bankofwisconsindells.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankofwisconsindells.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 82,
        "name": "Bankwell",
        "url": "https://www.bankwell.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankwell.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 83,
        "name": "Bar Harbor Bank",
        "url": "https://www.barharborbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@barharborbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 84,
        "name": "Bay State Savings",
        "url": "https://www.baystatesavings.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@baystatesavings.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 85,
        "name": "BayCoast Bank",
        "url": "https://www.baycoastbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@baycoastbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 86,
        "name": "Beacon Community Bank",
        "url": "https://www.beaconcommunitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@beaconcommunitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 87,
        "name": "BCB Bank",
        "url": "https://www.bcbbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bcbbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 88,
        "name": "Bell Bank",
        "url": "https://www.bellbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bellbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 89,
        "name": "Benchmark Community Bank",
        "url": "https://www.benchmarkcommunitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@benchmarkcommunitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 90,
        "name": "Bennet Federal Savings",
        "url": "https://www.bennetfederalsavings.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bennetfederalsavings.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 91,
        "name": "Blue Ridge Bank",
        "url": "https://www.blueridgebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@blueridgebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 92,
        "name": "Blue Foundry Bank",
        "url": "https://www.bluefoundrybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bluefoundrybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 93,
        "name": "Busey Bank",
        "url": "https://www.buseybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@buseybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 94,
        "name": "Byline Bank",
        "url": "https://www.bylinebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bylinebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 95,
        "name": "C&F Bank",
        "url": "https://www.cfbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cfbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 96,
        "name": "CB&S Bank",
        "url": "https://www.cbsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cbsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 97,
        "name": "Cedar Rapids Bank",
        "url": "https://www.cedarrapidsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cedarrapidsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 98,
        "name": "Centier Bank",
        "url": "https://www.centierbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centierbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 99,
        "name": "Central Bank MO",
        "url": "https://www.centralbankmo.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centralbankmo.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 100,
        "name": "Central Bank KS",
        "url": "https://www.centralbankks.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centralbankks.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 101,
        "name": "Central Bank of Boone County",
        "url": "https://www.centralbankofboonecounty.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centralbankofboonecounty.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 102,
        "name": "Central Trust Bank",
        "url": "https://www.centraltrustbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centraltrustbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 103,
        "name": "Chain Bridge Bank",
        "url": "https://www.chainbridgebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@chainbridgebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 104,
        "name": "Chemung Canal Trust",
        "url": "https://www.chemungcanaltrust.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@chemungcanaltrust.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 105,
        "name": "ChoiceOne Bank",
        "url": "https://www.choiceonebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@choiceonebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 106,
        "name": "City Bank Lubbock",
        "url": "https://www.citybanklubbock.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@citybanklubbock.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 107,
        "name": "Civista Bank",
        "url": "https://www.civistabank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@civistabank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 108,
        "name": "Claremont Savings",
        "url": "https://www.claremontsavings.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@claremontsavings.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 109,
        "name": "CoastalStates Bank",
        "url": "https://www.coastalstatesbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@coastalstatesbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 110,
        "name": "Coastal Community Bank",
        "url": "https://www.coastalcommunitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@coastalcommunitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 111,
        "name": "Colony Bank",
        "url": "https://www.colonybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@colonybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 112,
        "name": "Community Bank MS",
        "url": "https://www.communitybankms.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@communitybankms.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 113,
        "name": "Community Bank of Mississippi",
        "url": "https://www.communitybankofmississippi.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@communitybankofmississippi.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 114,
        "name": "Community National Bank TX",
        "url": "https://www.communitynationalbanktx.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@communitynationalbanktx.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 115,
        "name": "Community State Bank WI",
        "url": "https://www.communitystatebankwi.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@communitystatebankwi.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 116,
        "name": "Cornerstone Bank NE",
        "url": "https://www.cornerstonebankne.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cornerstonebankne.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 117,
        "name": "CrossFirst Bank",
        "url": "https://www.crossfirstbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@crossfirstbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 118,
        "name": "Dime Community Bank",
        "url": "https://www.dimecommunitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@dimecommunitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 119,
        "name": "Enterprise Bank",
        "url": "https://www.enterprisebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@enterprisebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 120,
        "name": "Equity Bank",
        "url": "https://www.equitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@equitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 121,
        "name": "Evans Bank",
        "url": "https://www.evansbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@evansbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 122,
        "name": "Exchange Bank CA",
        "url": "https://www.exchangebankca.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@exchangebankca.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 123,
        "name": "Farmers & Merchants Bank CA",
        "url": "https://www.farmersmerchantsbankca.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@farmersmerchantsbankca.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 124,
        "name": "Farmers National Bank OH",
        "url": "https://www.farmersnationalbankoh.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@farmersnationalbankoh.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 125,
        "name": "Farmers State Bank KS",
        "url": "https://www.farmersstatebankks.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@farmersstatebankks.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 126,
        "name": "Fidelity Bank NC",
        "url": "https://www.fidelitybanknc.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@fidelitybanknc.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 127,
        "name": "Fidelity Bank PA",
        "url": "https://www.fidelitybankpa.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@fidelitybankpa.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 128,
        "name": "FineMark National Bank",
        "url": "https://www.finemarknationalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@finemarknationalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 129,
        "name": "First Bank NJ",
        "url": "https://www.firstbanknj.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstbanknj.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 130,
        "name": "First Bank TN",
        "url": "https://www.firstbanktn.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstbanktn.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 131,
        "name": "First Bank & Trust SD",
        "url": "https://www.firstbanktrustsd.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstbanktrustsd.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 132,
        "name": "First Bankers Trust",
        "url": "https://www.firstbankerstrust.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstbankerstrust.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 133,
        "name": "First Community Bank SC",
        "url": "https://www.firstcommunitybanksc.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstcommunitybanksc.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 134,
        "name": "First Community Bank VA",
        "url": "https://www.firstcommunitybankva.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstcommunitybankva.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 135,
        "name": "First Federal Bank OH",
        "url": "https://www.firstfederalbankoh.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstfederalbankoh.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 136,
        "name": "First Federal Bank of Kansas City",
        "url": "https://www.firstfederalbankofkansascity.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstfederalbankofkansascity.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 137,
        "name": "First Federal Bank of Louisiana",
        "url": "https://www.firstfederalbankoflouisiana.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstfederalbankoflouisiana.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 138,
        "name": "First Federal Savings Evansville",
        "url": "https://www.firstfederalsavingsevansville.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstfederalsavingsevansville.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 139,
        "name": "First Financial Bank Cincinnati",
        "url": "https://www.firstfinancialbankcincinnati.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstfinancialbankcincinnati.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 140,
        "name": "First Financial Bank TX",
        "url": "https://www.firstfinancialbanktx.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstfinancialbanktx.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 141,
        "name": "First Financial Bankshares",
        "url": "https://www.firstfinancialbankshares.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstfinancialbankshares.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 142,
        "name": "First Internet Bank",
        "url": "https://www.firstinternetbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstinternetbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 143,
        "name": "First National Bank PA",
        "url": "https://www.firstnationalbankpa.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstnationalbankpa.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 144,
        "name": "First National Bank Alaska",
        "url": "https://www.firstnationalbankalaska.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstnationalbankalaska.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 145,
        "name": "First National Bank Texas",
        "url": "https://www.firstnationalbanktexas.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstnationalbanktexas.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 146,
        "name": "First Savings Bank IN",
        "url": "https://www.firstsavingsbankin.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstsavingsbankin.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 147,
        "name": "First Security Bank AR",
        "url": "https://www.firstsecuritybankar.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstsecuritybankar.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 148,
        "name": "First Western Trust Bank",
        "url": "https://www.firstwesterntrustbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@firstwesterntrustbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 149,
        "name": "Flagship Bank MN",
        "url": "https://www.flagshipbankmn.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@flagshipbankmn.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 150,
        "name": "Frontier Bank IA",
        "url": "https://www.frontierbankia.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@frontierbankia.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 151,
        "name": "Gate City Bank",
        "url": "https://www.gatecitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@gatecitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 152,
        "name": "Georgia Banking Company",
        "url": "https://www.georgiabankingcompany.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@georgiabankingcompany.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 153,
        "name": "Glenwood State Bank",
        "url": "https://www.glenwoodstatebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@glenwoodstatebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 154,
        "name": "Great Plains State Bank",
        "url": "https://www.greatplainsstatebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@greatplainsstatebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 155,
        "name": "Great Rivers Bank",
        "url": "https://www.greatriversbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@greatriversbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 156,
        "name": "Green Dot Bank",
        "url": "https://www.greendotbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@greendotbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 157,
        "name": "Guaranty Bank & Trust TX",
        "url": "https://www.guarantybanktrusttx.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@guarantybanktrusttx.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 158,
        "name": "Gulf Coast Bank & Trust",
        "url": "https://www.gulfcoastbanktrust.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@gulfcoastbanktrust.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 159,
        "name": "Hawthorn Bank",
        "url": "https://www.hawthornbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@hawthornbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 160,
        "name": "Heartland Bank OH",
        "url": "https://www.heartlandbankoh.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@heartlandbankoh.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 161,
        "name": "Heritage Bank WA",
        "url": "https://www.heritagebankwa.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@heritagebankwa.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 162,
        "name": "Heritage Bank of Nevada",
        "url": "https://www.heritagebankofnevada.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@heritagebankofnevada.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 163,
        "name": "Heritage Bank MN",
        "url": "https://www.heritagebankmn.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@heritagebankmn.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 164,
        "name": "Highlands Community Bank",
        "url": "https://www.highlandscommunitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@highlandscommunitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 165,
        "name": "Home Bank LA",
        "url": "https://www.homebankla.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@homebankla.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 166,
        "name": "Home Bank CA",
        "url": "https://www.homebankca.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@homebankca.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 167,
        "name": "HomeTrust Bank",
        "url": "https://www.hometrustbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@hometrustbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 168,
        "name": "Hometown Bank MA",
        "url": "https://www.hometownbankma.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@hometownbankma.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 169,
        "name": "Horizon Bank IN",
        "url": "https://www.horizonbankin.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@horizonbankin.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 170,
        "name": "IncredibleBank",
        "url": "https://www.incrediblebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@incrediblebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 171,
        "name": "INTRUST Bank",
        "url": "https://www.intrustbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@intrustbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 172,
        "name": "Investar Bank",
        "url": "https://www.investarbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@investarbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 173,
        "name": "Iowa State Bank",
        "url": "https://www.iowastatebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@iowastatebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 174,
        "name": "Jackson County Bank",
        "url": "https://www.jacksoncountybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@jacksoncountybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 175,
        "name": "Johnson Bank",
        "url": "https://www.johnsonbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@johnsonbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 176,
        "name": "Katahdin Trust",
        "url": "https://www.katahdintrust.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@katahdintrust.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 177,
        "name": "Lake City Bank",
        "url": "https://www.lakecitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@lakecitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 178,
        "name": "Lakeland Bank NJ",
        "url": "https://www.lakelandbanknj.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@lakelandbanknj.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 179,
        "name": "Landmark National Bank",
        "url": "https://www.landmarknationalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@landmarknationalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 180,
        "name": "Landmark Bank MO",
        "url": "https://www.landmarkbankmo.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@landmarkbankmo.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 181,
        "name": "Leader Bank",
        "url": "https://www.leaderbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@leaderbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 182,
        "name": "Liberty Bank CT",
        "url": "https://www.libertybankct.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@libertybankct.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 183,
        "name": "Liberty Bank LA",
        "url": "https://www.libertybankla.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@libertybankla.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 184,
        "name": "Live Oak Bank",
        "url": "https://www.liveoakbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@liveoakbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 185,
        "name": "Lone Star National Bank",
        "url": "https://www.lonestarnationalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@lonestarnationalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 186,
        "name": "MainStreet Bank VA",
        "url": "https://www.mainstreetbankva.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@mainstreetbankva.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 187,
        "name": "Mauch Chunk Trust",
        "url": "https://www.mauchchunktrust.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@mauchchunktrust.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 188,
        "name": "Mercantile Bank MI",
        "url": "https://www.mercantilebankmi.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@mercantilebankmi.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 189,
        "name": "Merchants Bank VT",
        "url": "https://www.merchantsbankvt.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@merchantsbankvt.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 190,
        "name": "Mid Penn Bank",
        "url": "https://www.midpennbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@midpennbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 191,
        "name": "Middlesex Savings Bank",
        "url": "https://www.middlesexsavingsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@middlesexsavingsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 192,
        "name": "Midwest BankCentre",
        "url": "https://www.midwestbankcentre.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@midwestbankcentre.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 193,
        "name": "Mountain Valley Bank CA",
        "url": "https://www.mountainvalleybankca.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@mountainvalleybankca.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 194,
        "name": "NBKC Bank",
        "url": "https://www.nbkcbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@nbkcbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 195,
        "name": "Newtek Bank",
        "url": "https://www.newtekbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@newtekbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 196,
        "name": "Northfield Bank",
        "url": "https://www.northfieldbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@northfieldbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 197,
        "name": "Northpointe Bank",
        "url": "https://www.northpointebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@northpointebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 198,
        "name": "North Shore Bank WI",
        "url": "https://www.northshorebankwi.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@northshorebankwi.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 199,
        "name": "Northside Bank GA",
        "url": "https://www.northsidebankga.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@northsidebankga.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 200,
        "name": "Oakworth Capital Bank",
        "url": "https://www.oakworthcapitalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@oakworthcapitalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 201,
        "name": "Origin Bank",
        "url": "https://www.originbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@originbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 202,
        "name": "OVBC Ohio Valley Bank",
        "url": "https://www.ovbcohiovalleybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@ovbcohiovalleybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 203,
        "name": "Pacific City Bank",
        "url": "https://www.pacificcitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@pacificcitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 204,
        "name": "Park Bank WI",
        "url": "https://www.parkbankwi.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@parkbankwi.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 205,
        "name": "Pathward",
        "url": "https://www.pathward.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@pathward.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 206,
        "name": "Alabama Community Bank",
        "url": "https://www.alabamacommunitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@alabamacommunitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 207,
        "name": "Amerant Bank",
        "url": "https://www.amerantbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@amerantbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 208,
        "name": "American Bank of Commerce",
        "url": "https://www.americanbankofcommerce.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@americanbankofcommerce.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 209,
        "name": "American National Bank TX",
        "url": "https://www.americannationalbanktx.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@americannationalbanktx.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 210,
        "name": "American National Bank NE",
        "url": "https://www.americannationalbankne.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@americannationalbankne.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 211,
        "name": "Ameriserv Financial Bank",
        "url": "https://www.ameriservfinancialbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@ameriservfinancialbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 212,
        "name": "Apple River State Bank",
        "url": "https://www.appleriverstatebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@appleriverstatebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 213,
        "name": "AuburnBank",
        "url": "https://www.auburnbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@auburnbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 214,
        "name": "Availa Bank",
        "url": "https://www.availabank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@availabank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 215,
        "name": "Axos Bank",
        "url": "https://www.axosbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@axosbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 216,
        "name": "Alerus Financial",
        "url": "https://www.alerusfinancial.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@alerusfinancial.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 217,
        "name": "American Business Bank",
        "url": "https://www.americanbusinessbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@americanbusinessbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 218,
        "name": "American State Bank",
        "url": "https://www.americanstatebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@americanstatebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 219,
        "name": "Arvest Bank",
        "url": "https://www.arvestbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@arvestbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 220,
        "name": "Atlantic Capital Bank",
        "url": "https://www.atlanticcapitalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@atlanticcapitalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 221,
        "name": "Austin Bank",
        "url": "https://www.austinbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@austinbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 222,
        "name": "BancFirst",
        "url": "https://www.bancfirst.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bancfirst.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 223,
        "name": "Bank-Fund Staff Federal Credit Union",
        "url": "https://www.bank-fundstafffederalcreditunion.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bank-fundstafffederalcreditunion.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 224,
        "name": "Bank7",
        "url": "https://www.bank7.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bank7.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 225,
        "name": "BankFirst Financial Services",
        "url": "https://www.bankfirstfinancialservices.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankfirstfinancialservices.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 226,
        "name": "BankPlus",
        "url": "https://www.bankplus.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bankplus.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 227,
        "name": "Banterra Bank",
        "url": "https://www.banterrabank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@banterrabank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 228,
        "name": "Bay Bank",
        "url": "https://www.baybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@baybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 229,
        "name": "Berkshire Bank",
        "url": "https://www.berkshirebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@berkshirebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 230,
        "name": "BKD Bank",
        "url": "https://www.bkdbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bkdbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 231,
        "name": "Bremer Bank",
        "url": "https://www.bremerbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@bremerbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 232,
        "name": "Brighton Bank",
        "url": "https://www.brightonbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@brightonbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 233,
        "name": "Brookline Bank",
        "url": "https://www.brooklinebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@brooklinebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 234,
        "name": "Business First Bank",
        "url": "https://www.businessfirstbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@businessfirstbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 235,
        "name": "Cambridge Savings Bank",
        "url": "https://www.cambridgesavingsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cambridgesavingsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 236,
        "name": "Camden National Bank",
        "url": "https://www.camdennationalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@camdennationalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 237,
        "name": "Cape Cod Five Cents Savings Bank",
        "url": "https://www.capecodfivecentssavingsbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@capecodfivecentssavingsbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 238,
        "name": "Capital City Bank",
        "url": "https://www.capitalcitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@capitalcitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 239,
        "name": "Carter Bank & Trust",
        "url": "https://www.carterbanktrust.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@carterbanktrust.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 240,
        "name": "Cass Commercial Bank",
        "url": "https://www.casscommercialbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@casscommercialbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 241,
        "name": "CBI Bank & Trust",
        "url": "https://www.cbibanktrust.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cbibanktrust.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 242,
        "name": "Central Bancompany",
        "url": "https://www.centralbancompany.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centralbancompany.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 243,
        "name": "Central Valley Community Bank",
        "url": "https://www.centralvalleycommunitybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centralvalleycommunitybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 244,
        "name": "Century Bank",
        "url": "https://www.centurybank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@centurybank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 245,
        "name": "City National Bank",
        "url": "https://www.citynationalbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@citynationalbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 246,
        "name": "CNB Bank",
        "url": "https://www.cnbbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cnbbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 247,
        "name": "Cogent Bank",
        "url": "https://www.cogentbank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@cogentbank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 248,
        "name": "Community Bank NA",
        "url": "https://www.communitybankna.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@communitybankna.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 249,
        "name": "Concordia Bank",
        "url": "https://www.concordiabank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@concordiabank.com",
            "type": "Department Email"
        },
        "backupContact": null
    },
    {
        "id": 250,
        "name": "ConnectOne Bank",
        "url": "https://www.connectonebank.com",
        "region": "National",
        "branches": 100,
        "hasDeepResearch": false,
        "hasValidatedContact": false,
        "primaryContact": {
            "email": "partnerships@connectonebank.com",
            "type": "Department Email"
        },
        "backupContact": null
    }
];

// Initialize localStorage if empty
let bankData = JSON.parse(localStorage.getItem('bankData')) || {};
banks.forEach(bank => {
    if (!bankData[bank.id]) {
        bankData[bank.id] = {
            sequences: {
                1: { completed: false, date: null },
                2: { completed: false, date: null },
                3: { completed: false, date: null },
                4: { completed: false, date: null }
            },
            contactName: '',
            contactEmail: '',
            notes: '',
            lastContact: null
        };
    }
});
localStorage.setItem('bankData', JSON.stringify(bankData));

// Current view
let currentView = 'all';

document.addEventListener('DOMContentLoaded', () => {
    loadView(currentView);
    updateStats();
});

function loadView(view) {
    currentView = view;
    
    // Update tab styling
    document.querySelectorAll('.tab-button').forEach(btn => {
        btn.classList.remove('active');
    });
    document.querySelector(`[onclick="loadView('${view}')"]`).classList.add('active');
    
    // Render appropriate view
    if (view === 'todo') {
        renderToDoView();
    } else {
        renderBanks();
    }
}

function renderToDoView() {
    const container = document.getElementById('banks-container');
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    const dueToday = [];
    const overdue = [];
    
    banks.forEach(bank => {
        const data = bankData[bank.id];
        const nextAction = getNextAction(bank.id);
        
        if (nextAction) {
            const dueDate = new Date(nextAction.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            
            if (dueDate < today) {
                overdue.push({ bank, nextAction });
            } else if (dueDate.getTime() === today.getTime()) {
                dueToday.push({ bank, nextAction });
            }
        }
    });
    
    let html = '<div class="todo-container">';
    
    // Overdue section
    if (overdue.length > 0) {
        html += `
            <div class="todo-section overdue-section">
                <h2>⚠️ Overdue (${overdue.length})</h2>
                <div class="todo-list">
                    ${overdue.map(item => renderToDoItem(item.bank, item.nextAction, true)).join('')}
                </div>
            </div>
        `;
    }
    
    // Due today section
    if (dueToday.length > 0) {
        html += `
            <div class="todo-section today-section">
                <h2>📅 Due Today (${dueToday.length})</h2>
                <div class="todo-list">
                    ${dueToday.map(item => renderToDoItem(item.bank, item.nextAction, false)).join('')}
                </div>
            </div>
        `;
    }
    
    // Empty state
    if (overdue.length === 0 && dueToday.length === 0) {
        html += `
            <div class="empty-state">
                <h2>✅ All caught up!</h2>
                <p>No emails due today or overdue. Check back tomorrow or start new outreach.</p>
            </div>
        `;
    }
    
    html += '</div>';
    container.innerHTML = html;
}

function renderToDoItem(bank, nextAction, isOverdue) {
    const research = bankResearch[bank.id] || {};
    const data = bankData[bank.id];
    
    return `
        <div class="todo-item ${isOverdue ? 'overdue' : ''}">
            <div class="todo-item-header">
                <h3>${bank.name}</h3>
                <span class="todo-badge ${isOverdue ? 'overdue-badge' : 'today-badge'}">
                    ${isOverdue ? `OVERDUE ${nextAction.daysOverdue} days` : 'DUE TODAY'}
                </span>
            </div>
            <div class="todo-item-body">
                <div class="todo-info">
                    <p><strong>Next Action:</strong> ${nextAction.actionText}</p>
                    <p><strong>Last Contact:</strong> ${nextAction.lastContactText}</p>
                    ${research.contacts ? `
                        <p><strong>Email:</strong> <a href="mailto:${research.contacts.primary}">${research.contacts.primary}</a></p>
                    ` : ''}
                </div>
                <div class="todo-actions">
                    <button class="btn btn-primary" onclick="copyEmailTemplate(${bank.id})">
                        📧 Copy Template
                    </button>
                    <button class="btn btn-secondary" onclick="toggleBankDetails(${bank.id}); loadView('all')">
                        View Full Details
                    </button>
                    <button class="btn btn-success" onclick="markSequenceSent(${bank.id}, ${nextAction.sequence})">
                        ✅ Mark as Sent
                    </button>
                </div>
            </div>
        </div>
    `;
}

function getNextAction(bankId) {
    const data = bankData[bankId];
    
    // Find the last completed sequence
    let lastSeq = 0;
    let lastDate = null;
    
    for (let i = 1; i <= 4; i++) {
        if (data.sequences[i].completed) {
            lastSeq = i;
            lastDate = data.sequences[i].date;
        } else {
            break;
        }
    }
    
    // If all sequences done, no action needed
    if (lastSeq === 4) return null;
    
    // Determine next sequence
    const nextSeq = lastSeq + 1;
    
    // Calculate due date
    let dueDate;
    if (lastSeq === 0) {
        // No emails sent yet - should send first email
        return null; // Don't show in to-do until they start
    } else {
        const daysSinceLastEmail = FOLLOW_UP_TIMING[lastSeq];
        dueDate = new Date(lastDate);
        dueDate.setDate(dueDate.getDate() + daysSinceLastEmail);
    }
    
    // Calculate days difference
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    dueDate.setHours(0, 0, 0, 0);
    
    const daysDiff = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
    const daysOverdue = daysDiff < 0 ? Math.abs(daysDiff) : 0;
    
    // Format last contact date
    const lastContactDate = new Date(lastDate);
    const daysAgo = Math.floor((today - lastContactDate) / (1000 * 60 * 60 * 24));
    
    return {
        sequence: nextSeq,
        dueDate: dueDate,
        daysUntilDue: daysDiff >= 0 ? daysDiff : 0,
        daysOverdue: daysOverdue,
        actionText: `Send Email ${nextSeq}`,
        lastContactText: `Email ${lastSeq} sent ${daysAgo} days ago`
    };
}

function markSequenceSent(bankId, sequence) {
    const data = bankData[bankId];
    data.sequences[sequence].completed = true;
    data.sequences[sequence].date = new Date().toISOString();
    data.lastContact = new Date().toISOString();
    
    localStorage.setItem('bankData', JSON.stringify(bankData));
    
    // Reload current view
    if (currentView === 'todo') {
        renderToDoView();
    } else {
        renderBanks();
    }
    updateStats();
    
    alert(`Email ${sequence} marked as sent for ${banks.find(b => b.id === bankId).name}!`);
}

function updateStats() {
    const stats = {
        total: banks.length,
        deepResearch: 0,
        notContacted: 0,
        seq1: 0,
        seq2: 0,
        seq3: 0,
        seq4: 0,
        todoCount: 0,
        overdueCount: 0
    };
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    banks.forEach(bank => {
        const data = bankData[bank.id];
        const research = bankResearch[bank.id];
        
        // Count deep research
        if (research && research.idealContact) {
            stats.deepResearch++;
        }
        
        // Count by sequence status
        let lastCompleted = 0;
        for (let i = 1; i <= 4; i++) {
            if (data.sequences[i].completed) {
                lastCompleted = i;
            }
        }
        
        if (lastCompleted === 0) stats.notContacted++;
        else if (lastCompleted === 1) stats.seq1++;
        else if (lastCompleted === 2) stats.seq2++;
        else if (lastCompleted === 3) stats.seq3++;
        else if (lastCompleted === 4) stats.seq4++;
        
        // Count to-dos
        const nextAction = getNextAction(bank.id);
        if (nextAction) {
            const dueDate = new Date(nextAction.dueDate);
            dueDate.setHours(0, 0, 0, 0);
            
            if (dueDate <= today) {
                stats.todoCount++;
                if (dueDate < today) {
                    stats.overdueCount++;
                }
            }
        }
    });
    
    document.getElementById('total-banks').textContent = stats.total;
    document.getElementById('deep-research').textContent = stats.deepResearch;
    document.getElementById('not-contacted').textContent = stats.notContacted;
    document.getElementById('seq1-sent').textContent = stats.seq1;
    document.getElementById('seq2-sent').textContent = stats.seq2;
    document.getElementById('seq3-sent').textContent = stats.seq3;
    document.getElementById('seq4-sent').textContent = stats.seq4;
    document.getElementById('todo-count').textContent = stats.todoCount;
    document.getElementById('overdue-count').textContent = stats.overdueCount;
}

function renderBanks() {
    const container = document.getElementById('banks-container');
    
    let filtered = banks;
    
    // Filter by current view
    if (currentView === 'seq1') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 1;
        });
    } else if (currentView === 'seq2') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 2;
        });
    } else if (currentView === 'seq3') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 3;
        });
    } else if (currentView === 'seq4') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 4;
        });
    } else if (currentView === 'not-contacted') {
        filtered = banks.filter(b => {
            const lastSeq = getLastCompletedSequence(b.id);
            return lastSeq === 0;
        });
    }
    
    container.innerHTML = filtered.map(bank => renderBankCard(bank)).join('');
}

function getLastCompletedSequence(bankId) {
    const data = bankData[bankId];
    let lastSeq = 0;
    for (let i = 1; i <= 4; i++) {
        if (data.sequences[i].completed) {
            lastSeq = i;
        } else {
            break;
        }
    }
    return lastSeq;
}

function renderBankCard(bank) {
    const data = bankData[bank.id];
    const research = bankResearch[bank.id] || {};
    const lastSeq = getLastCompletedSequence(bank.id);
    const nextAction = getNextAction(bank.id);
    
    const hasDeepResearch = research.idealContact != null;
    
    // Calculate status display
    let statusDisplay = '';
    if (lastSeq === 0) {
        statusDisplay = '<span class="status-badge not-contacted">NOT CONTACTED</span>';
    } else if (lastSeq === 4) {
        statusDisplay = '<span class="status-badge completed">COMPLETED (4/4)</span>';
    } else {
        statusDisplay = `<span class="status-badge in-progress">IN PROGRESS (${lastSeq}/4)</span>`;
    }
    
    // Calculate timing display
    let timingDisplay = '';
    if (lastSeq > 0 && lastSeq < 4) {
        const lastDate = new Date(data.sequences[lastSeq].date);
        const today = new Date();
        const daysAgo = Math.floor((today - lastDate) / (1000 * 60 * 60 * 24));
        
        if (nextAction) {
            const dueDate = new Date(nextAction.dueDate);
            const daysDiff = Math.floor((dueDate - today) / (1000 * 60 * 60 * 24));
            
            if (daysDiff < 0) {
                timingDisplay = `
                    <div class="timing-display overdue">
                        <span class="timing-last">Last email: ${daysAgo} days ago</span>
                        <span class="timing-next overdue-text">⚠️ OVERDUE by ${Math.abs(daysDiff)} days</span>
                    </div>
                `;
            } else if (daysDiff === 0) {
                timingDisplay = `
                    <div class="timing-display due-today">
                        <span class="timing-last">Last email: ${daysAgo} days ago</span>
                        <span class="timing-next today-text">📅 SEND TODAY</span>
                    </div>
                `;
            } else {
                timingDisplay = `
                    <div class="timing-display upcoming">
                        <span class="timing-last">Last email: ${daysAgo} days ago</span>
                        <span class="timing-next">Send in ${daysDiff} days</span>
                    </div>
                `;
            }
        }
    }
    
    return `
        <div class="bank-card ${hasDeepResearch ? 'has-deep-research' : ''}" data-id="${bank.id}">
            <div class="bank-header" onclick="toggleBankDetails(${bank.id})">
                <div class="bank-info">
                    <h2>
                        ${bank.name}
                        ${bank.hasDeepResearch ? '<span class="research-badge deep">✅ DEEP RESEARCH</span>' : ''}
                        ${bank.hasValidatedContact ? '<span class="research-badge validated">✅ VALIDATED CONTACT</span>' : ''}
                    </h2>
                    <a href="${bank.url}" target="_blank" onclick="event.stopPropagation()">${bank.url}</a>
                    <p style="margin-top: 8px; color: #6c757d; font-size: 14px;">
                        ${bank.region} • ${bank.branches} branches
                        ${bank.primaryContact ? `<br><strong>Primary Contact:</strong> ${bank.primaryContact.name ? `${bank.primaryContact.name} (${bank.primaryContact.title}) - ` : ''}${bank.primaryContact.email}${bank.primaryContact.type ? ` <span style="font-size:11px;background:#d1ecf1;padding:2px 6px;border-radius:4px;">${bank.primaryContact.type}</span>` : ''}` : ''}
                        ${bank.backupContact ? `<br><strong>Backup Contact:</strong> ${bank.backupContact.email} <span style="font-size:11px;background:#f8f9fa;padding:2px 6px;border-radius:4px;">${bank.backupContact.type}</span>` : ''}
                    </p>
                    ${timingDisplay}
                </div>
                <div class="bank-status">
                    ${statusDisplay}
                </div>
            </div>
            
            <div class="bank-details" id="details-${bank.id}">
                ${hasDeepResearch ? renderDeepResearch(bank.id, research) : renderStarterResearch(bank.id)}
                ${renderSequenceTracker(bank.id, data)}
                ${renderNotes(bank.id, data)}
                ${renderActionButtons(bank)}
            </div>
        </div>
    `;
}

function renderDeepResearch(bankId, research) {
    return `
        <div class="alert info">
            <strong>✅ DEEP RESEARCH AVAILABLE</strong> - This bank has comprehensive intel ready to use!
        </div>
        
        ${research.contacts ? `
        <div class="detail-section">
            <h4>📧 Contact Information - READY TO EMAIL</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Primary Contact</h5>
                    <p><strong><a href="mailto:${research.contacts.primary}">${research.contacts.primary}</a></strong></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.primary}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Backup Contact</h5>
                    <p><a href="mailto:${research.contacts.backup}">${research.contacts.backup}</a></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.backup}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Department</h5>
                    <p><strong>${research.contacts.department}</strong></p>
                    <p style="font-size: 12px; color: #6c757d;">${research.contacts.location}</p>
                </div>
            </div>
        </div>
        ` : ''}
        
        ${research.idealContact ? `
        <div class="detail-section">
            <h4>🎯 Ideal Contact</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Title</h5>
                    <p><strong>${research.idealContact.title}</strong></p>
                    <p style="font-size: 12px; color: #6c757d;">Alt: ${research.idealContact.alternateTitle}</p>
                </div>
                <div class="info-card">
                    <h5>Level & Reasoning</h5>
                    <p>${research.idealContact.level}</p>
                </div>
                <div class="info-card">
                    <h5>Email Format</h5>
                    <p><strong>${research.idealContact.emailFormat}</strong></p>
                    ${research.idealContact.emailNote ? `<p style="font-size: 12px; color: #e65100;"><strong>Note:</strong> ${research.idealContact.emailNote}</p>` : ''}
                </div>
                <div class="info-card">
                    <h5>LinkedIn Search</h5>
                    <p style="font-size: 12px; font-family: monospace;">${research.idealContact.linkedInSearch}</p>
                </div>
            </div>
        </div>
        ` : ''}
        
        ${research.demographics ? `
        <div class="detail-section">
            <h4>📊 Demographics & Opportunity</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Middle School Students</h5>
                    <p><strong>${research.demographics.students}</strong></p>
                </div>
                <div class="info-card">
                    <h5>Potential Families (6%)</h5>
                    <p><strong>${research.demographics.potential}</strong></p>
                </div>
                <div class="info-card">
                    <h5>Conservative Est (1%)</h5>
                    <p><strong>${research.demographics.conservative}</strong></p>
                </div>
                <div class="info-card">
                    <h5>Calculation</h5>
                    <p style="font-size: 12px;">${research.demographics.calculation}</p>
                </div>
            </div>
        </div>
        ` : ''}
        
        ${research.initiatives && research.initiatives.primary ? `
        <div class="detail-section">
            <h4>🎯 Key Initiatives</h4>
            <div class="initiative-card">
                <h6>${research.initiatives.primary.title}</h6>
                <p>${research.initiatives.primary.description}</p>
                <p style="margin-top: 8px;"><strong>Hook:</strong> ${research.initiatives.primary.hook}</p>
                ${research.initiatives.primary.link ? `<p style="margin-top: 5px; font-size: 12px;"><a href="https://${research.initiatives.primary.link}" target="_blank">${research.initiatives.primary.link}</a></p>` : ''}
            </div>
            ${research.initiatives.secondary ? `
                <div class="initiative-card" style="margin-top: 10px;">
                    <h6>${research.initiatives.secondary.title}</h6>
                    <p>${research.initiatives.secondary.description}</p>
                    <p style="margin-top: 8px;"><strong>Hook:</strong> ${research.initiatives.secondary.hook}</p>
                </div>
            ` : ''}
        </div>
        ` : ''}
        
        ${research.talkingPoints ? `
        <div class="detail-section">
            <h4>💬 Talking Points</h4>
            <ul class="talking-points">
                ${research.talkingPoints.map(point => `<li>${point}</li>`).join('')}
            </ul>
        </div>
        ` : ''}
        
        ${research.template ? `
        <div class="detail-section">
            <h4>📧 Template Recommendation</h4>
            <div class="template-rec">
                <h5>${research.template.recommended}</h5>
                <p><strong>Why:</strong> ${research.template.reasoning}</p>
                <p style="margin-top: 10px;"><strong>Subject:</strong> ${research.template.subjectLine}</p>
                <p style="margin-top: 10px;"><strong>Customization Points:</strong></p>
                <ul>
                    ${research.template.customPoints.map(point => `<li>${point}</li>`).join('')}
                </ul>
            </div>
        </div>
        ` : ''}
        
        ${research.researchStatus ? `
        <div class="alert">
            <strong>Research Status:</strong> ${research.researchStatus}
        </div>
        ` : ''}
    `;
}

function renderStarterResearch(bankId) {
    const research = bankResearch[bankId] || {};
    return `
        <div class="alert">
            <strong>ℹ️ STARTER RESEARCH</strong> - Basic intel available. Full research coming soon. See <code>all-banks-starter-research.md</code> for quick reference.
        </div>
        
        ${research.contacts ? `
        <div class="detail-section">
            <h4>📧 Contact Information - READY TO EMAIL</h4>
            <div class="info-grid">
                <div class="info-card">
                    <h5>Primary Contact</h5>
                    <p><strong><a href="mailto:${research.contacts.primary}">${research.contacts.primary}</a></strong></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.primary}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Backup Contact</h5>
                    <p><a href="mailto:${research.contacts.backup}">${research.contacts.backup}</a></p>
                    <button class="btn-action" onclick="navigator.clipboard.writeText('${research.contacts.backup}'); alert('Copied!')">Copy Email</button>
                </div>
                <div class="info-card">
                    <h5>Department</h5>
                    <p><strong>${research.contacts.department}</strong></p>
                    <p style="font-size: 12px; color: #6c757d;">${research.contacts.location}</p>
                </div>
            </div>
        </div>
        ` : ''}
    `;
}

function renderSequenceTracker(bankId, data) {
    return `
        <div class="detail-section">
            <h4>📬 Email Sequence Tracker</h4>
            <div class="sequence-tracker">
                ${[1, 2, 3, 4].map(seq => `
                    <div class="sequence-box ${data.sequences[seq].completed ? 'completed' : ''}">
                        <label>
                            <input type="checkbox" 
                                   ${data.sequences[seq].completed ? 'checked' : ''}
                                   onchange="toggleSequence(${bankId}, ${seq})">
                            <span class="sequence-title">Email ${seq}</span>
                            ${data.sequences[seq].date ? `
                                <span class="sequence-date">${new Date(data.sequences[seq].date).toLocaleDateString()}</span>
                                <span class="time-since">${getTimeSince(data.sequences[seq].date)}</span>
                            ` : ''}
                        </label>
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

function renderNotes(bankId, data) {
    return `
        <div class="detail-section">
            <h4>📝 Contact & Notes</h4>
            <div class="notes-grid">
                <div>
                    <label>Contact Name:</label>
                    <input type="text" 
                           value="${data.contactName || ''}" 
                           onchange="saveContactInfo(${bankId}, 'contactName', this.value)"
                           placeholder="e.g., John Smith">
                </div>
                <div>
                    <label>Contact Email:</label>
                    <input type="email" 
                           value="${data.contactEmail || ''}" 
                           onchange="saveContactInfo(${bankId}, 'contactEmail', this.value)"
                           placeholder="e.g., john.smith@bank.com">
                </div>
                <div style="grid-column: 1 / -1;">
                    <label>Notes:</label>
                    <textarea 
                        onchange="saveContactInfo(${bankId}, 'notes', this.value)"
                        placeholder="Add notes, responses, next steps..."
                        rows="3">${data.notes || ''}</textarea>
                </div>
            </div>
        </div>
    `;
}

function renderActionButtons(bank) {
    return `
        <div class="action-buttons">
            <button class="btn btn-primary" onclick="copyEmailTemplate(${bank.id})">
                📧 Copy Email Template
            </button>
            <button class="btn btn-secondary" onclick="searchLinkedIn(${bank.id})">
                🔍 Search LinkedIn
            </button>
            <button class="btn btn-secondary" onclick="window.open('${bank.url}', '_blank')">
                🌐 Visit Website
            </button>
        </div>
    `;
}

function toggleBankDetails(bankId) {
    const details = document.getElementById(`details-${bankId}`);
    details.classList.toggle('show');
}

function toggleSequence(bankId, sequence) {
    const data = bankData[bankId];
    data.sequences[sequence].completed = !data.sequences[sequence].completed;
    
    if (data.sequences[sequence].completed) {
        data.sequences[sequence].date = new Date().toISOString();
        data.lastContact = new Date().toISOString();
    } else {
        data.sequences[sequence].date = null;
        // Clear subsequent sequences if unchecking
        for (let i = sequence + 1; i <= 4; i++) {
            data.sequences[i].completed = false;
            data.sequences[i].date = null;
        }
    }
    
    localStorage.setItem('bankData', JSON.stringify(bankData));
    renderBanks();
    updateStats();
}

function saveContactInfo(bankId, field, value) {
    bankData[bankId][field] = value;
    localStorage.setItem('bankData', JSON.stringify(bankData));
}

function getTimeSince(dateString) {
    const date = new Date(dateString);
    const now = new Date();
    const days = Math.floor((now - date) / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'today';
    if (days === 1) return '1 day ago';
    return `${days} days ago`;
}

function copyEmailTemplate(bankId) {
    const bank = banks.find(b => b.id === bankId);
    const data = bankData[bankId];
    const research = bankResearch[bankId] || {};
    
    const demographics = research.demographics?.potential || '100,000+ families';
    const students = research.demographics?.students || '1M+ middle school students';
    
    const template = `Subject: ${research.template?.subjectLine || `Reaching middle schoolers in ${bank.region}`}

Hi ${data.contactName || '[First Name]'},

There are roughly ${students} in ${bank.region} right now, and almost none of them are learning about money from their local bank.

The national banks are trying to change that for their customers. ${bank.name} could do it for yours.

Chase, Bank of America, and Capital One are teaching middle schoolers about money. Kids who start banking young are 30% more likely to stay customers for life, and 6 out of 10 parents say they would pick a bank that offers this for their kids.

These banks are locking in the next generation early, and most community banks have not had a way to do the same.

With ${bank.branches} locations and years in ${bank.region}, even reaching a small percentage of those families could mean ${demographics}.

There is a financial literacy program for middle schoolers built to make that happen. It already has 100 students using it, and it does not require building anything new.

Would you be open to a 15-minute call to see if this could be a fit?

Warm regards,
Ananya Kakarlapudi`;
    
    navigator.clipboard.writeText(template).then(() => {
        alert('Email template copied to clipboard!');
    });
}

function searchLinkedIn(bankId) {
    const bank = banks.find(b => b.id === bankId);
    const research = bankResearch[bankId];
    
    let searchQuery;
    if (research && research.idealContact && research.idealContact.linkedInSearch) {
        searchQuery = research.idealContact.linkedInSearch;
    } else {
        searchQuery = `"${bank.name}" AND "Community Development" AND Director`;
    }
    
    const url = `https://www.linkedin.com/search/results/people/?keywords=${encodeURIComponent(searchQuery)}`;
    window.open(url, '_blank');
}

function exportData() {
    const dataStr = JSON.stringify(bankData, null, 2);
    const blob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `bank-outreach-data-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
}
