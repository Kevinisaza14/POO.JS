// Simulador XAMPP

const connexData = {
    host: "localhost",
    user: "root",
    password: "",
    database: "users"
}

const usersDB = [
    {
        "id": 4714,
        "uid": "3f0afa36-170e-4755-9c71-8b40f3c83197",
        "password": "VHr4Jksi67",
        "first_name": "Maggie",
        "last_name": "Huels",
        "username": "maggie.huels",
        "email": "maggie.huels@email.com",
        "avatar": "https://robohash.org/quodaliasnulla.png?size=300x300&set=set1",
        "gender": "Genderqueer",
        "phone_number": "+261 620-051-6600",
        "social_insurance_number": "585109259",
        "date_of_birth": "1991-11-29",
        "employment": {
            "title": "Chief Mining Producer",
            "key_skill": "Communication"
        },
        "address": {
            "city": "Littleside",
            "street_name": "Pfannerstill Square",
            "street_address": "8476 Indira Stravenue",
            "zip_code": "50713",
            "state": "Nevada",
            "country": "United States",
            "coordinates": {
                "lat": -59.728812527833696,
                "lng": -95.25439285701708
            }
        },
        "credit_card": {
            "cc_number": "5486-4315-3962-2349"
        },
        "subscription": {
            "plan": "Free Trial",
            "status": "Active",
            "payment_method": "Bitcoins",
            "term": "Payment in advance"
        }
    },
    {
        "id": 2717,
        "uid": "495aa4aa-d6d4-4ccf-815b-0bb0f46c39a2",
        "password": "f4bcSasn9g",
        "first_name": "Huey",
        "last_name": "Schiller",
        "username": "huey.schiller",
        "email": "huey.schiller@email.com",
        "avatar": "https://robohash.org/hicnoneos.png?size=300x300&set=set1",
        "gender": "Genderqueer",
        "phone_number": "+357 1-142-003-3109 x215",
        "social_insurance_number": "439408105",
        "date_of_birth": "2004-03-17",
        "employment": {
            "title": "Consulting Supervisor",
            "key_skill": "Work under pressure"
        },
        "address": {
            "city": "East Cristinbury",
            "street_name": "Dwight Coves",
            "street_address": "445 Jakubowski Centers",
            "zip_code": "85252-2006",
            "state": "Montana",
            "country": "United States",
            "coordinates": {
                "lat": -3.172914826857152,
                "lng": 91.93193768627305
            }
        },
        "credit_card": {
            "cc_number": "4949575923143"
        },
        "subscription": {
            "plan": "Gold",
            "status": "Active",
            "payment_method": "Debit card",
            "term": "Full subscription"
        }
    },
    {
        "id": 9392,
        "uid": "de1bd9a2-5333-44b9-ac56-08a3e076564a",
        "password": "oTiJOQ9ayu",
        "first_name": "Rick",
        "last_name": "Howell",
        "username": "rick.howell",
        "email": "rick.howell@email.com",
        "avatar": "https://robohash.org/voluptatenumquamfuga.png?size=300x300&set=set1",
        "gender": "Genderqueer",
        "phone_number": "+973 (972) 730-8276 x095",
        "social_insurance_number": "571295054",
        "date_of_birth": "1990-12-05",
        "employment": {
            "title": "Direct Education Producer",
            "key_skill": "Organisation"
        },
        "address": {
            "city": "Lake Derickville",
            "street_name": "Raisa Valley",
            "street_address": "47203 Klein Roads",
            "zip_code": "16456-3205",
            "state": "Washington",
            "country": "United States",
            "coordinates": {
                "lat": -40.448652290313916,
                "lng": 38.69114445965894
            }
        },
        "credit_card": {
            "cc_number": "6771-8991-2823-5941"
        },
        "subscription": {
            "plan": "Diamond",
            "status": "Pending",
            "payment_method": "Money transfer",
            "term": "Monthly"
        }
    },
    {
        "id": 4047,
        "uid": "801871c9-c8c1-4ba6-beed-530865c121ce",
        "password": "8RjUymgw7K",
        "first_name": "Lachelle",
        "last_name": "Hickle",
        "username": "lachelle.hickle",
        "email": "lachelle.hickle@email.com",
        "avatar": "https://robohash.org/rationebeataetemporibus.png?size=300x300&set=set1",
        "gender": "Bigender",
        "phone_number": "+594 849.824.7608 x940",
        "social_insurance_number": "314300922",
        "date_of_birth": "1980-02-20",
        "employment": {
            "title": "Marketing Agent",
            "key_skill": "Self-motivated"
        },
        "address": {
            "city": "Tatyanaberg",
            "street_name": "Marcia Isle",
            "street_address": "83156 Jessica Locks",
            "zip_code": "68849-5570",
            "state": "Minnesota",
            "country": "United States",
            "coordinates": {
                "lat": -71.72512256675417,
                "lng": -86.35346610713434
            }
        },
        "credit_card": {
            "cc_number": "4749-6643-8243-2830"
        },
        "subscription": {
            "plan": "Business",
            "status": "Active",
            "payment_method": "Alipay",
            "term": "Payment in advance"
        }
    },
    {
        "id": 5917,
        "uid": "8f892182-5f08-40b1-b5c7-97af259a7418",
        "password": "Z1xTQwB8O2",
        "first_name": "Lasonya",
        "last_name": "Graham",
        "username": "lasonya.graham",
        "email": "lasonya.graham@email.com",
        "avatar": "https://robohash.org/etasit.png?size=300x300&set=set1",
        "gender": "Agender",
        "phone_number": "+66 1-778-318-2247 x815",
        "social_insurance_number": "751472044",
        "date_of_birth": "2001-05-05",
        "employment": {
            "title": "Direct IT Facilitator",
            "key_skill": "Fast learner"
        },
        "address": {
            "city": "Reynoldsshire",
            "street_name": "Lizeth Ports",
            "street_address": "11316 Gilberto Cape",
            "zip_code": "22924-6872",
            "state": "Kansas",
            "country": "United States",
            "coordinates": {
                "lat": 22.941963929727066,
                "lng": -139.07848113093215
            }
        },
        "credit_card": {
            "cc_number": "5459-7062-9294-4128"
        },
        "subscription": {
            "plan": "Gold",
            "status": "Blocked",
            "payment_method": "Cheque",
            "term": "Annual"
        }
    },
    {
        "id": 2484,
        "uid": "97d9e9ce-3503-4db3-a13b-5ba8094d9ea6",
        "password": "UdT7SbgvIN",
        "first_name": "Benton",
        "last_name": "Zboncak",
        "username": "benton.zboncak",
        "email": "benton.zboncak@email.com",
        "avatar": "https://robohash.org/nonmolestiaeofficiis.png?size=300x300&set=set1",
        "gender": "Female",
        "phone_number": "+1-876 (689) 368-8614 x40507",
        "social_insurance_number": "922004569",
        "date_of_birth": "1993-10-25",
        "employment": {
            "title": "Corporate IT Strategist",
            "key_skill": "Networking skills"
        },
        "address": {
            "city": "Larsonmouth",
            "street_name": "Keebler Canyon",
            "street_address": "576 Shemeka Ramp",
            "zip_code": "37131-8800",
            "state": "Missouri",
            "country": "United States",
            "coordinates": {
                "lat": 77.69949036347225,
                "lng": -50.9292370220154
            }
        },
        "credit_card": {
            "cc_number": "4381-4315-7891-0026"
        },
        "subscription": {
            "plan": "Student",
            "status": "Pending",
            "payment_method": "Cheque",
            "term": "Monthly"
        }
    },
    {
        "id": 9290,
        "uid": "2182f3a3-c6d5-4d4a-827b-39aee2931883",
        "password": "L7mTohIzln",
        "first_name": "Antone",
        "last_name": "Collins",
        "username": "antone.collins",
        "email": "antone.collins@email.com",
        "avatar": "https://robohash.org/placeatveroquibusdam.png?size=300x300&set=set1",
        "gender": "Male",
        "phone_number": "+1-345 (508) 526-4807 x6788",
        "social_insurance_number": "381825330",
        "date_of_birth": "1984-05-01",
        "employment": {
            "title": "Regional Education Director",
            "key_skill": "Communication"
        },
        "address": {
            "city": "Silasbury",
            "street_name": "Howell Passage",
            "street_address": "8260 Skiles Fields",
            "zip_code": "39324-7526",
            "state": "Michigan",
            "country": "United States",
            "coordinates": {
                "lat": 56.172636079563176,
                "lng": 148.43218085409183
            }
        },
        "credit_card": {
            "cc_number": "4286600867361"
        },
        "subscription": {
            "plan": "Professional",
            "status": "Pending",
            "payment_method": "Cash",
            "term": "Monthly"
        }
    },
    {
        "id": 557,
        "uid": "1ce7a424-c73f-4ee7-92c7-290a3a9fc23c",
        "password": "XeoDOS3umv",
        "first_name": "Rolland",
        "last_name": "Boyer",
        "username": "rolland.boyer",
        "email": "rolland.boyer@email.com",
        "avatar": "https://robohash.org/temporibusvelitaccusantium.png?size=300x300&set=set1",
        "gender": "Genderqueer",
        "phone_number": "+249 537-586-7551 x490",
        "social_insurance_number": "680683646",
        "date_of_birth": "1967-11-27",
        "employment": {
            "title": "Product Architect",
            "key_skill": "Proactive"
        },
        "address": {
            "city": "New Simon",
            "street_name": "Matt Overpass",
            "street_address": "13058 Kohler Streets",
            "zip_code": "92116",
            "state": "Georgia",
            "country": "United States",
            "coordinates": {
                "lat": -61.99479740144403,
                "lng": 89.52016961562418
            }
        },
        "credit_card": {
            "cc_number": "4112310742746"
        },
        "subscription": {
            "plan": "Business",
            "status": "Blocked",
            "payment_method": "Paypal",
            "term": "Payment in advance"
        }
    },
    {
        "id": 4083,
        "uid": "4740dce3-1174-41e3-905e-5fa56dcd8102",
        "password": "lhrDOEZSKs",
        "first_name": "Tonda",
        "last_name": "Breitenberg",
        "username": "tonda.breitenberg",
        "email": "tonda.breitenberg@email.com",
        "avatar": "https://robohash.org/voluptatemdoloribusnihil.png?size=300x300&set=set1",
        "gender": "Genderqueer",
        "phone_number": "+213 637-859-7065 x87289",
        "social_insurance_number": "257476366",
        "date_of_birth": "1972-07-30",
        "employment": {
            "title": "Chief Producer",
            "key_skill": "Self-motivated"
        },
        "address": {
            "city": "South Chiquita",
            "street_name": "Kilback Summit",
            "street_address": "175 Ali Hollow",
            "zip_code": "94690-7791",
            "state": "Arizona",
            "country": "United States",
            "coordinates": {
                "lat": -52.28714010806704,
                "lng": -53.624646061502006
            }
        },
        "credit_card": {
            "cc_number": "6771-8973-2537-5304"
        },
        "subscription": {
            "plan": "Professional",
            "status": "Pending",
            "payment_method": "Money transfer",
            "term": "Annual"
        }
    },
    {
        "id": 6224,
        "uid": "5e4bd724-396c-4af9-bd3a-d33f9a3c652a",
        "password": "iyVwIAng2q",
        "first_name": "Lavenia",
        "last_name": "Steuber",
        "username": "lavenia.steuber",
        "email": "lavenia.steuber@email.com",
        "avatar": "https://robohash.org/providentvoluptatemet.png?size=300x300&set=set1",
        "gender": "Bigender",
        "phone_number": "+421 (229) 327-2071",
        "social_insurance_number": "718147309",
        "date_of_birth": "2005-04-07",
        "employment": {
            "title": "Sales Agent",
            "key_skill": "Communication"
        },
        "address": {
            "city": "South Walkershire",
            "street_name": "Jakubowski Parks",
            "street_address": "90892 Jason Glens",
            "zip_code": "21494",
            "state": "Montana",
            "country": "United States",
            "coordinates": {
                "lat": -40.36848059681503,
                "lng": 51.61501013936763
            }
        },
        "credit_card": {
            "cc_number": "6771-8937-0171-6872"
        },
        "subscription": {
            "plan": "Silver",
            "status": "Active",
            "payment_method": "Paypal",
            "term": "Annual"
        }
    },
    {
        "id": 2868,
        "uid": "681157a1-28bf-41ef-ae18-cb5de7aa0ed1",
        "password": "o4X1FN0Dqk",
        "first_name": "Garth",
        "last_name": "Langworth",
        "username": "garth.langworth",
        "email": "garth.langworth@email.com",
        "avatar": "https://robohash.org/asperioresnequeest.png?size=300x300&set=set1",
        "gender": "Bigender",
        "phone_number": "+57 937-606-2881 x9546",
        "social_insurance_number": "503442451",
        "date_of_birth": "1991-04-27",
        "employment": {
            "title": "Direct Community-Services Planner",
            "key_skill": "Work under pressure"
        },
        "address": {
            "city": "New Ara",
            "street_name": "Klein Prairie",
            "street_address": "9059 Cremin Run",
            "zip_code": "20629-0872",
            "state": "Washington",
            "country": "United States",
            "coordinates": {
                "lat": -85.95322851507433,
                "lng": -44.02559814725424
            }
        },
        "credit_card": {
            "cc_number": "4682526040754"
        },
        "subscription": {
            "plan": "Basic",
            "status": "Idle",
            "payment_method": "Money transfer",
            "term": "Payment in advance"
        }
    },
    {
        "id": 2515,
        "uid": "5fdd76e2-bef3-4480-94ae-c43225f4e785",
        "password": "ycb8FHQ6E3",
        "first_name": "Wilmer",
        "last_name": "Bogan",
        "username": "wilmer.bogan",
        "email": "wilmer.bogan@email.com",
        "avatar": "https://robohash.org/consequaturlaborumdolore.png?size=300x300&set=set1",
        "gender": "Bigender",
        "phone_number": "+7 (475) 363-3770",
        "social_insurance_number": "288579253",
        "date_of_birth": "1968-01-18",
        "employment": {
            "title": "Legacy Banking Consultant",
            "key_skill": "Work under pressure"
        },
        "address": {
            "city": "Shaynemouth",
            "street_name": "Waelchi Fields",
            "street_address": "8409 Melania Keys",
            "zip_code": "04752-5387",
            "state": "Wisconsin",
            "country": "United States",
            "coordinates": {
                "lat": -46.19241318425586,
                "lng": 91.35765460932265
            }
        },
        "credit_card": {
            "cc_number": "4469-2038-1124-8984"
        },
        "subscription": {
            "plan": "Premium",
            "status": "Active",
            "payment_method": "Paypal",
            "term": "Full subscription"
        }
    },
    {
        "id": 5907,
        "uid": "f7373750-5faa-48be-8cb4-344d1c33a154",
        "password": "clVLMouIpR",
        "first_name": "Silas",
        "last_name": "Kertzmann",
        "username": "silas.kertzmann",
        "email": "silas.kertzmann@email.com",
        "avatar": "https://robohash.org/possimussitnesciunt.png?size=300x300&set=set1",
        "gender": "Polygender",
        "phone_number": "+673 850.754.5328 x624",
        "social_insurance_number": "675912141",
        "date_of_birth": "1974-11-29",
        "employment": {
            "title": "Design Architect",
            "key_skill": "Technical savvy"
        },
        "address": {
            "city": "West Derick",
            "street_name": "Johnston Forge",
            "street_address": "202 Aja Point",
            "zip_code": "41149-4604",
            "state": "Virginia",
            "country": "United States",
            "coordinates": {
                "lat": 16.833988608656057,
                "lng": 84.55241471956253
            }
        },
        "credit_card": {
            "cc_number": "6771-8992-9920-9006"
        },
        "subscription": {
            "plan": "Essential",
            "status": "Idle",
            "payment_method": "Debit card",
            "term": "Monthly"
        }
    },
    {
        "id": 8436,
        "uid": "9d763982-ede4-4df2-88fa-b812e2b52be8",
        "password": "ke2V5jpUHg",
        "first_name": "Aron",
        "last_name": "Kuhn",
        "username": "aron.kuhn",
        "email": "aron.kuhn@email.com",
        "avatar": "https://robohash.org/ducimusconsecteturvoluptatibus.png?size=300x300&set=set1",
        "gender": "Male",
        "phone_number": "+688 1-798-752-1372 x6797",
        "social_insurance_number": "135840056",
        "date_of_birth": "1966-11-05",
        "employment": {
            "title": "International Representative",
            "key_skill": "Fast learner"
        },
        "address": {
            "city": "East Santinaview",
            "street_name": "Shaunta Fort",
            "street_address": "604 Many Path",
            "zip_code": "26370",
            "state": "Utah",
            "country": "United States",
            "coordinates": {
                "lat": 48.12462734413538,
                "lng": -150.94774710373372
            }
        },
        "credit_card": {
            "cc_number": "5134-6336-9799-7449"
        },
        "subscription": {
            "plan": "Premium",
            "status": "Blocked",
            "payment_method": "Apple Pay",
            "term": "Monthly"
        }
    },
    {
        "id": 4804,
        "uid": "3f73efcd-18c0-4fa2-89e5-23852fc2703d",
        "password": "0hn6m9NXHS",
        "first_name": "Bart",
        "last_name": "Koelpin",
        "username": "bart.koelpin",
        "email": "bart.koelpin@email.com",
        "avatar": "https://robohash.org/molestiaspossimussit.png?size=300x300&set=set1",
        "gender": "Male",
        "phone_number": "+40 979-250-9319 x3310",
        "social_insurance_number": "642476386",
        "date_of_birth": "1986-04-08",
        "employment": {
            "title": "Global Technology Facilitator",
            "key_skill": "Self-motivated"
        },
        "address": {
            "city": "Jasmineborough",
            "street_name": "Kasey Bypass",
            "street_address": "696 Dee Viaduct",
            "zip_code": "68895-1813",
            "state": "Kansas",
            "country": "United States",
            "coordinates": {
                "lat": -59.84724666592929,
                "lng": 168.49390643874176
            }
        },
        "credit_card": {
            "cc_number": "5584-1192-7430-7793"
        },
        "subscription": {
            "plan": "Gold",
            "status": "Blocked",
            "payment_method": "WeChat Pay",
            "term": "Annual"
        }
    },
    {
        "id": 7390,
        "uid": "3348ad35-e39e-4152-aa15-0909328954b3",
        "password": "E8529vetUA",
        "first_name": "Lasandra",
        "last_name": "Ledner",
        "username": "lasandra.ledner",
        "email": "lasandra.ledner@email.com",
        "avatar": "https://robohash.org/etdoloremalias.png?size=300x300&set=set1",
        "gender": "Male",
        "phone_number": "+252 999.451.3874",
        "social_insurance_number": "281800342",
        "date_of_birth": "2002-08-23",
        "employment": {
            "title": "Community-Services Supervisor",
            "key_skill": "Teamwork"
        },
        "address": {
            "city": "Port Salena",
            "street_name": "Loria Knolls",
            "street_address": "7362 Ellis Village",
            "zip_code": "43227-9926",
            "state": "Maine",
            "country": "United States",
            "coordinates": {
                "lat": -85.86617646025832,
                "lng": -131.48982049571413
            }
        },
        "credit_card": {
            "cc_number": "6771-8949-0315-1371"
        },
        "subscription": {
            "plan": "Free Trial",
            "status": "Blocked",
            "payment_method": "Alipay",
            "term": "Full subscription"
        }
    },
    {
        "id": 2955,
        "uid": "68ae94c6-18a0-4aaa-826b-6b4b3f64826e",
        "password": "9Lifeq17cK",
        "first_name": "Vilma",
        "last_name": "Wiegand",
        "username": "vilma.wiegand",
        "email": "vilma.wiegand@email.com",
        "avatar": "https://robohash.org/doloremquelaborenumquam.png?size=300x300&set=set1",
        "gender": "Female",
        "phone_number": "+354 1-974-622-0102 x178",
        "social_insurance_number": "436850481",
        "date_of_birth": "1966-08-10",
        "employment": {
            "title": "National Farming Orchestrator",
            "key_skill": "Communication"
        },
        "address": {
            "city": "Kellyeville",
            "street_name": "Lewis Groves",
            "street_address": "1103 King Summit",
            "zip_code": "90228",
            "state": "Delaware",
            "country": "United States",
            "coordinates": {
                "lat": 20.377887737315675,
                "lng": 123.43150161940315
            }
        },
        "credit_card": {
            "cc_number": "5357-3130-6366-9472"
        },
        "subscription": {
            "plan": "Standard",
            "status": "Active",
            "payment_method": "Google Pay",
            "term": "Full subscription"
        }
    },
    {
        "id": 2443,
        "uid": "ebef6227-2190-4c2e-ae6b-536d0406a701",
        "password": "PvMIJ1WdfF",
        "first_name": "Ninfa",
        "last_name": "Haag",
        "username": "ninfa.haag",
        "email": "ninfa.haag@email.com",
        "avatar": "https://robohash.org/corruptiutomnis.png?size=300x300&set=set1",
        "gender": "Non-binary",
        "phone_number": "+974 (485) 679-5072 x05193",
        "social_insurance_number": "263608754",
        "date_of_birth": "1988-07-29",
        "employment": {
            "title": "Healthcare Planner",
            "key_skill": "Work under pressure"
        },
        "address": {
            "city": "Lake Brooks",
            "street_name": "Soraya Well",
            "street_address": "60716 Bashirian Street",
            "zip_code": "71383",
            "state": "Virginia",
            "country": "United States",
            "coordinates": {
                "lat": 32.38550429920454,
                "lng": 117.03668483470426
            }
        },
        "credit_card": {
            "cc_number": "4650630604104"
        },
        "subscription": {
            "plan": "Business",
            "status": "Idle",
            "payment_method": "Cheque",
            "term": "Annual"
        }
    },
    {
        "id": 6594,
        "uid": "f71041cf-284c-4aec-aaeb-27d232e34178",
        "password": "hR8DY7wUGe",
        "first_name": "Anton",
        "last_name": "Bednar",
        "username": "anton.bednar",
        "email": "anton.bednar@email.com",
        "avatar": "https://robohash.org/veritatisblanditiisesse.png?size=300x300&set=set1",
        "gender": "Non-binary",
        "phone_number": "+973 179.593.9513 x3171",
        "social_insurance_number": "372245159",
        "date_of_birth": "1971-11-08",
        "employment": {
            "title": "Consulting Associate",
            "key_skill": "Self-motivated"
        },
        "address": {
            "city": "East Kristy",
            "street_name": "Wisozk Stream",
            "street_address": "28486 Dewitt Station",
            "zip_code": "55076",
            "state": "New Jersey",
            "country": "United States",
            "coordinates": {
                "lat": 7.924364658357746,
                "lng": 37.70692157254632
            }
        },
        "credit_card": {
            "cc_number": "5596-0785-0201-1617"
        },
        "subscription": {
            "plan": "Free Trial",
            "status": "Active",
            "payment_method": "Debit card",
            "term": "Payment in advance"
        }
    },
    {
        "id": 666,
        "uid": "1a01f103-090f-4cbe-8b7b-269ad5234109",
        "password": "t9CYEQWviN",
        "first_name": "Danial",
        "last_name": "Schimmel",
        "username": "danial.schimmel",
        "email": "danial.schimmel@email.com",
        "avatar": "https://robohash.org/asperioresipsamdolor.png?size=300x300&set=set1",
        "gender": "Genderqueer",
        "phone_number": "+95 777-973-6691 x9470",
        "social_insurance_number": "559443734",
        "date_of_birth": "1977-03-27",
        "employment": {
            "title": "Government Associate",
            "key_skill": "Technical savvy"
        },
        "address": {
            "city": "Lesmouth",
            "street_name": "Maxie Lights",
            "street_address": "9392 Lonny Dale",
            "zip_code": "96523",
            "state": "Illinois",
            "country": "United States",
            "coordinates": {
                "lat": 74.68045707454624,
                "lng": -61.822195114988816
            }
        },
        "credit_card": {
            "cc_number": "4230-6132-3979-0615"
        },
        "subscription": {
            "plan": "Bronze",
            "status": "Idle",
            "payment_method": "Credit card",
            "term": "Full subscription"
        }
    }
];

module.exports = { connexData, usersDB };