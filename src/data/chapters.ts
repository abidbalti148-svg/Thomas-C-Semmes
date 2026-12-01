import { PlayData, RouteId, ThemePalette } from '../types/story';
import squareGrouperBackdrop from '../assets/images/square_grouper_backdrop_1796081831098.jpg';
import hoaCondoBackdrop from '../assets/images/hoa_condo_backdrop_1796081829929.jpg';

export const HERO_THEATER_BACKDROP = '/assets/aistudio/Group_1__4__01a82f56.png';
export const HERO_THEATER_VIDEO =
  '/assets/aistudio/7988642-uhd_4096_2160_25fps_8745eb5d.mp4';

export const THEME_MAP: Record<RouteId, ThemePalette> = {
  '/': { primary: '#d1494b', secondary: '#8b1e20', name: 'crimson' },
  '/sunshine-and-sinkholes': { primary: '#EB825C', secondary: '#C95D3A', name: 'coral' },
  '/square-grouper': { primary: '#4ba7c0', secondary: '#32788b', name: 'teal' },
  '/intelligent-life': { primary: '#4aa7f9', secondary: '#1e93f9', name: 'blue' },
  '/hoa': { primary: '#8fb36b', secondary: '#55703a', name: 'olive' },
  '/i-dream-of-jimmy': { primary: '#ff45a5', secondary: '#fa1c8f', name: 'pink' },
  '/the-waffle-hut': { primary: '#faae2b', secondary: '#f79824', name: 'yellow' },
  '/hurricane-helga': { primary: '#34d3b6', secondary: '#0ca085', name: 'aqua' },
  '/about': { primary: '#d1494b', secondary: '#8b1e20', name: 'crimson' },
  '/playwright': { primary: '#d1494b', secondary: '#8b1e20', name: 'crimson' },
};

export const PLAYS: PlayData[] = [
  {
    id: 'the-waffle-hut',
    route: '/the-waffle-hut',
    playNumber: 'Vol. I · Play 1',
    title: 'The Waffle Hut',
    subtitle: 'October 16th · First Day of Fantasy Fest in Key West, Florida.',
    company: 'SUNSHINE AND SINKHOLES · SIX FUNNY PLAYS · VOLUME I',
    credits: 'Written by Clark Semmes · Volume I, Play 1',
    venue: 'The Only Waffle Hut Restaurant in the Florida Keys',
    showDates: 'October 16th · First Day of Fantasy Fest',
    tickets: 'Open 24 Hours · Even When the Power Is Out',
    summary:
      'In flooded, freezing Key West on the opening day of Fantasy Fest, manager Kate tries to reopen the Keys’ only Waffle Hut before Regional Manager Smith drops in by helicopter—with raccoons in the men’s room, a hunky lineman named Fred, Fantasy Fest drag queen Iona Trailer, and Hemingway regular Papa Joe.',
    theme: THEME_MAP['/the-waffle-hut'],
    posterImage: '/assets/aistudio/Rectangle_1__3__f7e63627.png',
    backdropImage: '/assets/aistudio/image_9__3__51e0b3c9.png',
    backdropMood: 'waffle-diner',
    heroAtmosphere: 'rain-diner',
    heroVisualImage: '/assets/aistudio/image_91adc2f7.png',
    featuredCast: ['Kate', 'Jane', 'Tommy', 'Fred', 'Iguana Woman', 'Iona Trailer', 'Papa Joe', 'James Smith'],
    ambientFreq: 174.61,
    settingText:
      'It is October 16th, the first day of Fantasy Fest, in Key West, Florida. A freak storm has just blown through the Florida Keys. Key West is flooded, the electricity is out, and the temperature has touched freezing. Inside the only Waffle Hut restaurant in the Keys, chairs are strewn around and trash is everywhere.',
    characters: [
      {
        name: 'KATE',
        role: 'Waffle Hut Manager',
        bio: 'Trying to keep the only Waffle Hut in the Keys open while ankle deep in floodwater, without power, and with a family of raccoons sheltering in the men’s room—all before Regional Manager James Smith lands in the Waffle Hut helicopter.',
      },
      {
        name: 'JANE',
        role: 'Waffle Hut Waitress',
        bio: 'Walks in through four inches of floodwater with her son Tommy, coaches Kate on the secrets of rich creamy butter and four ex-husbands, and refuses to cross path with the men’s room raccoons.',
      },
      {
        name: 'TOMMY',
        role: 'Son of Jane',
        bio: 'Sidetracked on the flooded walk to school—and bravely attempting to use the Waffle Hut restroom without disturbing its furry new tenants.',
      },
      {
        name: 'FRED',
        role: 'Lineman and Waffle Hut Customer',
        bio: 'Spotted the OPEN sign and strikes a deal: he fires up the Waffle Hut generator out back for a large black coffee, sparks instant chemistry with Kate, and proves he’s the one man who can calm her restless mind.',
      },
      {
        name: 'IGUANA WOMAN',
        role: 'Fantasy Fest Local',
        bio: 'Braving the freak Keys cold snap in full Fantasy Fest spirit.',
      },
      {
        name: 'IONA TRAILER',
        role: 'Drag Queen',
        bio: 'Faints dead away upon meeting the bathroom “rats,” gets hired on the spot to pass the Regional Manager’s inspection using secret Waffle Hut menu codes, and lands an executive promotion to Atlanta headquarters.',
      },
      {
        name: 'PAPA JOE',
        role: 'Hemingway Impersonator',
        bio: 'Key West old-timer in a white beard reciting The Old Man and the Sea over flooded linoleum and reminding Kate never to let corporate ruin her freedom.',
      },
      {
        name: 'JAMES SMITH',
        role: 'Waffle Hut Regional Manager',
        bio: 'Insists by phone—and via helicopter touch-down at 11:00 AM sharp—that a Waffle Hut never closes, obsesses over cleanliness, and mistakes a raccoon whisker for an eyelash.',
      },
    ],
    featuredGallery: [
      {
        imageSrc: '/assets/aistudio/image_6c60b327.png',
        alt: 'The Waffle Hut — Fantasy Fest Parrot Costume Character',
      },
      {
        imageSrc: '/assets/aistudio/image_f47fbcf9.png',
        alt: 'The Waffle Hut — Pirate Character',
      },
      {
        imageSrc: '/assets/aistudio/image_6c5a420d.png',
        alt: 'The Waffle Hut — Island Woman with Conch Shell',
      },
    ],
    closingReflection:
      'A Waffle Hut never closes—even ankle deep in water with raccoons in the men’s room, a jukebox humming, and Fred staying in Key West to calm Kate’s mind.',
    productionNotes: [
      'Play 1 in Six Funny Plays · Volume I (Pages 1–29), set in flooded Key West on October 16th.',
      'Features Acts I–III with Kate, Jane, Tommy, Fred, Iguana Woman, Iona Trailer, Papa Joe, and Regional Manager Smith.',
      'Pairs slapstick storm survival, secret diner plate codes, and Key West romance over a cup of black coffee.',
    ],
    scenes: [
      {
        id: 'wh-s1',
        soundMood: 'stage',
        narrationTop: [
          'ACT I — Inside the only Waffle Hut restaurant in the Keys, chairs are strewn around and trash is everywhere. KATE wades ankle deep through floodwater on her cell phone with Regional Manager James Smith.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_91adc2f7.png',
        imageCrop: 'wide',
        caption: 'Act I · Kate on the Phone While Raccoons Shelter in the Men’s Room',
        bubbles: [
          {
            id: 'wh-b1',
            text: 'Wa wa wa wa wa wa.',
            speaker: 'Regional Manager Smith',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'wh-b2',
            text: 'Yes sir, I understand, I know you want us to reopen immediately, but you’ve got to understand—the power is out, I’m ankle deep in water, and there’s a family of raccoons sheltering in our men’s room.',
            speaker: 'Kate (on cell phone)',
            variant: 'light',
            align: 'right',
          },
          {
            id: 'wh-b2b',
            text: 'You’re coming in the Waffle Hut helicopter? I didn’t even know that Waffle Hut had a helicopter. You’ll be here right before noon? My job is on the line? Yes sir, I understand.',
            speaker: 'Kate',
            variant: 'dark',
            align: 'left',
          },
        ],
      },
      {
        id: 'wh-s2',
        soundMood: 'comedy',
        narrationTop: [
          'KATE hangs up and begins setting up chairs. JANE splashes through four inches of floodwater with her son, TOMMY—and soon Fantasy Fest regulars IONA TRAILER, PAPA JOE, and IGUANA WOMAN wander out of the freeze.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_cdaf3974.png',
        imageCrop: 'wide',
        caption: 'Act I · Jane and Tommy Splash Into the Flooded Waffle Hut',
        bubbles: [
          {
            id: 'wh-b3',
            text: 'What a freaking mess! I was taking Tommy to school, but the roads are all flooded. I doubt the school’s open anyway.',
            speaker: 'Jane',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'wh-b4',
            text: 'Jane, I need a waitress. The big boss is coming to make sure we are open. — Waitress for who? You ain’t got no customers, no electricity, and four inches of water on the floor!',
            speaker: 'Kate & Jane',
            variant: 'light',
            align: 'right',
          },
          {
            id: 'wh-b4b',
            text: 'Mom, can I use the bathroom? — Sure baby, just don’t touch anything.',
            speaker: 'Tommy & Jane',
            variant: 'dark',
            align: 'left',
          },
        ],
      },
      {
        id: 'wh-s3',
        soundMood: 'spotlight',
        narrationTop: [
          'ACTS I & II — Lineman FRED starts the generator in exchange for black coffee, while KATE recruits drag queen IONA TRAILER as temporary waitress and drills the sacred Waffle Hut commandments: a frisbee means waffle, oink means bacon, “The Mark” is two sunny-side-up eggs with bacon, and you NEVER unplug the jukebox!',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_74f1183a.png',
        imageCrop: 'wide',
        caption: 'Acts I & II · Fred Returns for Coffee While Kate Preps for Inspection',
        bubbles: [
          {
            id: 'wh-b5',
            text: 'Your generator is running. I’ll take a large cup of coffee, black. — Cup of Joe, high and dry. Coming right up.',
            speaker: 'Fred & Kate',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'wh-b6',
            text: 'Lay it on thick Kate, like rich creamy butter! Feed that man waffles and fill his coffee cup!',
            speaker: 'Jane',
            variant: 'light',
            align: 'right',
          },
          {
            id: 'wh-b7',
            text: '“Frisbee” is waffle, “oink” is bacon, and if I yell “The Mark,” get ready for the big boss! Plus Iona—you look fabulous, just remember the first rule: Waffle Hut does NOT have rats!',
            speaker: 'Kate & Iona Trailer',
            variant: 'dark',
            align: 'left',
          },
        ],
        interactiveChoice: {
          prompt: 'It’s 11:00 AM and the Waffle Hut helicopter is circling! How do you save Kate’s inspection?',
          options: [
            {
              id: 'coffee-deal',
              label: 'Serve Fred his black coffee & enlist him for the final sweep',
              reflection:
                'Fred works the generator and stands beside Kate—proving he’s the one calm spot in the Key West storm.',
            },
            {
              id: 'iona-code',
              label: 'Put Iona Trailer behind the counter calling “Frisbee!” and “Oink!”',
              reflection:
                'Regional Manager Smith is so dazzled by Iona’s flawless plate-code theatrics that he promotes Iona to corporate HQ in Atlanta!',
            },
            {
              id: 'eyelash-cover',
              label: 'Explain away that suspicious black hair as “just an eyelash”',
              reflection:
                'Smith buys it completely—never guessing the raccoons are watching from behind the men’s room door.',
            },
          ],
        },
      },
      {
        id: 'wh-s4',
        soundMood: 'encore',
        narrationTop: [
          'ACT III — At 11:00 AM sharp, JAMES SMITH drops in from the Waffle Hut helicopter, slips past the raccoon hair (“just an eyelash”), and whisks IONA TRAILER off to Atlanta corporate HQ. When the storm clears, FRED declines his next storm-chasing deployment to stay in Key West with KATE.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/Rectangle_1__3__f7e63627.png',
        imageCrop: 'full',
        caption: 'Act III Finale · The Waffle Hut · Key West, Florida',
        bubbles: [
          {
            id: 'wh-b8',
            text: 'Every time I start thinking, you calm my mind. Stay in Key West with me, Fred. — Only if the coffee’s black and the waffles keep coming.',
            speaker: 'Kate & Fred',
            variant: 'light',
            align: 'center',
          },
        ],
      },
    ],
  },
  {
    id: 'hurricane-helga',
    route: '/hurricane-helga',
    playNumber: 'Vol. I · Play 2',
    title: 'Hurricane Helga',
    subtitle: 'Category 5 laughs at M & J Real Estate & Bait in Pompano Point, Florida.',
    company: 'SUNSHINE AND SINKHOLES · SIX FUNNY PLAYS · VOLUME I',
    credits: 'Written by Clark Semmes · Volume I, Play 2',
    venue: 'M & J Real Estate & Bait · Pompano Point, Florida',
    showDates: 'Acts I, II & III · Complete Stage Comedy',
    tickets: 'King Mel’s Hurricane Special: $20 Warm Beer · Cash Only',
    summary:
      'At M & J Real Estate & Bait in Pompano Point, Mel and JoAnn juggle an approaching Category 5 storm, Weather Channel icon Jim Cantore, a dancing personified Hurricane Helga, a surfer selling her board, Elon Musk & Grimes bidding to buy the whole town, and King Mel’s 6500-watt generator empire.',
    theme: THEME_MAP['/hurricane-helga'],
    posterImage: '/assets/aistudio/Rectangle_8__1__80a99980.png',
    backdropImage: '/assets/aistudio/image_7__1__a1d6686e.png',
    backdropMood: 'storm-gale',
    heroAtmosphere: 'hurricane-swirl',
    heroVisualImage: '/assets/aistudio/image_15bcdc35.png',
    featuredCast: ['Mel', 'JoAnn', 'Charlie', 'Summer', 'Elon Musk', 'Grimes', 'Jim Cantore', 'Helga'],
    ambientFreq: 138.59,
    settingText:
      'M & J Real Estate & Bait, a combined real estate office and bait shop in Pompano Point, Florida run by husband and wife Mel and JoAnn. On the left is JoAnn’s desk beneath a sign reading “Free Fishing Rod with Every Home Purchase.” On the right is Mel’s bait shop beneath “Good Things Come to Those Who Bait.” Between them stands the town bulletin board—while Helga and Jim Cantore interact downstage in front of the set.',
    characters: [
      {
        name: 'MEL',
        role: 'Bait Retailer & Self-Crowned King Mel',
        bio: 'Fountain of malapropisms (“rocket surgeon,” “linguini extractions,” “gluten free”), fiercely loyal to Pompano Point, and opportunistic owner of the 6500-watt “Mel’s Monster” generator.',
      },
      {
        name: 'JOANN',
        role: 'Real Estate Broker',
        bio: 'Honest, hard-working broker in her early 60s trying to keep a roof over Pompano Point while Mel turns their bait shop into a post-storm monarchy.',
      },
      {
        name: 'CHARLIE',
        role: 'Fisherman',
        bio: 'Retired to a life of fishing and Red Bulls at 35—equally fluent in fish-to-politician analogies and ducking storm-tossed shutters to save Mr. Puddles.',
      },
      {
        name: 'SUMMER',
        role: 'Surfer & Nature Girl',
        bio: 'Left hotel management to surf full time and live cleanly by the sea, forced to hawk her surfboard just before Helga’s swells roll in.',
      },
      {
        name: 'ELON MUSK & GRIMES',
        role: 'SpaceX Founder & Social Media Siren',
        bio: 'Looking to buy all of Pompano Point for a half-mile launch pad before pivoting to a $4 billion Disney Space Adventure deal while filming storm selfies.',
      },
      {
        name: 'JAMES & JULIA (& MR. PUDDLES)',
        role: 'Snowbirds & Designer Goldendoodle',
        bio: 'Liberal-arts academics from Cambridge, MA adjusting to hurricane shutters, warm beer, and rescuing precious Mr. Puddles from flying storm debris.',
      },
      {
        name: 'SHELLY & TRACY',
        role: 'Neighbor & Top-Selling Realtor',
        bio: 'Shelly rides out a blown-off roof with zero patience for Silicon Valley; Tracy rescues Charlie’s flooded pickup using an Open House flag rope.',
      },
      {
        name: 'JIM CANTORE & HELGA',
        role: 'Weather Legend & Personified Category 5 Storm',
        bio: 'Downstage narrators of the gale—Helga in her swirling cloud garment squirting the front row with squirt guns while tangoeing nose-to-nose with Cantore.',
      },
    ],
    closingReflection:
      'When Helga clears and Café Bustelo washes ashore from Cuba, even a Category 5 storm can’t break Pompano Point—though Tropical Storm Ingelbert is already spinning up behind her.',
    productionNotes: [
      'Play 2 in Six Funny Plays · Volume I (Pages 31–75), spanning Acts I, II, and III.',
      'Features Jim Cantore and Hurricane Helga interacting directly in front of the proscenium.',
      'Includes King Mel’s 6500W generator takeover, Tracy’s truck rescue, Mr. Puddles in the shutters, and Elon’s Disney pivot.',
    ],
    scenes: [
      {
        id: 'hh-s1',
        soundMood: 'stage',
        narrationTop: [
          'ACT I — At M & J Real Estate & Bait, MEL breakfasts on a Red Bull while JOANN preps Open House signs. Downstage, Weather Channel icon JIM CANTORE introduces HURRICANE HELGA swirling in her storm-cloud coat.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_15bcdc35.png',
        imageCrop: 'wide',
        caption: 'Act I · M & J Real Estate & Bait — Mel & JoAnn',
        bubbles: [
          {
            id: 'hh-b1',
            text: 'How’s the fishing this morning? The mackerel are running—and the blues are singing, and the pompano are a go-go.',
            speaker: 'JoAnn & Mel',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'hh-b2',
            text: 'They’re calling it Helga. Helga?! You don’t need to be a rocket surgeon to figure out hurricanes should be named Matthew or Rita! — Actually, I think it’s German. It means Holy.',
            speaker: 'Mel & Charlie',
            variant: 'light',
            align: 'right',
          },
          {
            id: 'hh-b2b',
            text: 'James and Julia Worthington just bought that oceanfront place. He’s a professor of “linguistic interactions.” — Linguini Extractions? This town could use another pasta joint!',
            speaker: 'JoAnn & Mel',
            variant: 'dark',
            align: 'left',
          },
        ],
      },
      {
        id: 'hh-s2',
        soundMood: 'comedy',
        narrationTop: [
          'SUMMER pins a flyer to sell her surfboard before rent comes due, while MEL washes down pint ice cream with Red Bull and fiercely defends his “gluten-free” lifestyle.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_97ce4531.png',
        imageCrop: 'wide',
        caption: 'Act I · Summer Posts Her Surfboard Flyer While Mel Eats Ice Cream',
        bubbles: [
          {
            id: 'hh-b3',
            text: 'We live in Florida and you’re eating guar gum? You should go gluten free! — I am gluten free! Haven’t done anything gluten in like two weeks!',
            speaker: 'Summer & Mel',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'hh-b4',
            text: 'Going into your friend’s tackle box and stealing a lure—that’s totally gluten! — That’s not gluten, that’s just being a bad person!',
            speaker: 'Mel & Summer',
            variant: 'light',
            align: 'right',
          },
        ],
      },
      {
        id: 'hh-s3',
        soundMood: 'spotlight',
        narrationTop: [
          'ACT II — ELON MUSK and GRIMES offer to buy all of Pompano Point for a SpaceX launch pad. Then HELGA slams ashore—knocking off SHELLY’s roof, sparking a fierce tango between HELGA and JIM CANTORE, and inspiring MEL to fire up “Mel’s Monster” generator and crown himself King Mel!',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_4b611d82.png',
        imageCrop: 'wide',
        caption: 'Acts I & II · Elon Musk, JoAnn, Mel, Charlie & Grimes',
        bubbles: [
          {
            id: 'hh-b5',
            text: 'The launch pad would be right where we are standing. — Listen here Rocket Man, this land is already occupado. We’re not selling just so you can come out smelling like a bandit!',
            speaker: 'Elon Musk & Mel',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'hh-b6',
            text: 'I control the generator, therefore I control the electricity, and therefore I am KING! Twenty dollars a beer—cash only!',
            speaker: 'King Mel',
            variant: 'light',
            align: 'right',
          },
          {
            id: 'hh-b7',
            text: 'Tracy just towed Charlie’s truck out of the flood with her Open House flag rope—and Charlie pulled Mr. Puddles straight out of the shutters!',
            speaker: 'JoAnn & Julia',
            variant: 'dark',
            align: 'left',
          },
        ],
        interactiveChoice: {
          prompt: 'Hurricane Helga is howling over Pompano Point. Which storm-shelter crisis do you tackle first?',
          options: [
            {
              id: 'rocket-man',
              label: 'Reject Elon Musk’s SpaceX buyout before dinner',
              reflection:
                'Elon shrugs and immediately phones Disney to close a $4 billion space-themed roller coaster deal instead.',
            },
            {
              id: 'king-mel',
              label: 'Pay $20 for an outlet plug on “Mel’s Monster” generator',
              reflection:
                'Heavy is the head that wears the crown—until JoAnn reminds King Mel whose name is actually on the lease.',
            },
            {
              id: 'cantore-tango',
              label: 'Watch Jim Cantore tango nose-to-nose with Helga downstage',
              reflection:
                'Front-row warning: Helga comes armed with squirt guns and zero respect for barometric pressure.',
            },
          ],
        },
      },
      {
        id: 'hh-s4',
        soundMood: 'encore',
        narrationTop: [
          'ACT III — In the sunny aftermath, neighbors trade storm survival tales over Café Bustelo that washed ashore from Cuba, Elon celebrates a $4B Disney partnership, and Jim Cantore spots Tropical Storm Ingelbert already swirling on radar.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/Rectangle_8__1__80a99980.png',
        imageCrop: 'full',
        caption: 'Act III Finale · Hurricane Helga',
        bubbles: [
          {
            id: 'hh-b8',
            text: '“A blue fish is like an old drinking buddy. Now a pompano... a pompano is like a politician.”',
            speaker: 'Charlie',
            variant: 'light',
            align: 'center',
          },
        ],
      },
    ],
  },
  {
    id: 'intelligent-life',
    route: '/intelligent-life',
    playNumber: 'Vol. I · Play 3',
    title: 'Intelligent Life',
    subtitle: 'Cape Canaveral picks up a deep-space signal—and Blatoo lands straight at Site A1A.',
    company: 'SUNSHINE AND SINKHOLES · SIX FUNNY PLAYS · VOLUME I',
    credits: 'Written by Clark Semmes · Volume I, Play 3',
    venue: 'J&M Real Estate and Bait Shop · Site A1A (27.92° N, -80.48° W)',
    showDates: 'Acts I, II & III · 0720 Hours Contact Team B9',
    tickets: 'Cash, Major Credit Cards & Cold Budweiser Only',
    summary:
      'When Cape Canaveral intercepts a deep-space transmission containing H2O, CO2, and C2H5OH pointed directly at Mel & JoAnne’s Florida shop, Space Force Agents Smith and Jones move in—right before Blatoo steps out of an orbiting Tesla Roadster craving Budweiser, Barbara Eden, and one passenger for a three-month cosmic tour.',
    theme: THEME_MAP['/intelligent-life'],
    posterImage: '/assets/aistudio/Rectangle_7__1__663cb3b6.png',
    backdropImage: '/assets/aistudio/image_10__3__85caa0b6.png',
    backdropMood: 'alien-inlet',
    heroAtmosphere: 'ufo-beam',
    heroVisualImage: '/assets/aistudio/image_14__2__c0271c96.png',
    featuredCast: ['Mel', 'JoAnne', 'Charlie', 'Agents Smith & Jones', 'Blatoo', 'Summer', 'James', 'Elon Musk'],
    ambientFreq: 164.81,
    settingText:
      'J&M Real Estate and Bait Shop in Pompano Point, Florida (Site A1A, 27.92° N, -80.48° W). While Mel, JoAnne, and fisherman Charlie debate classic TV shows, Teslas, and talking horse Mr. Ed, Cape Canaveral traces deep-space signals straight to their dock—preceding the arrival of Space Force agents, linguist James Worthington III, surfer Summer, Elon Musk, and green extraterrestrial Blatoo.',
    characters: [
      {
        name: 'MEL & JOANNE',
        role: 'Bait Shop Owner & Real Estate Broker',
        bio: 'Unbothered by flying saucers unless they refuse cash or credit cards—until JoAnne takes Blatoo up on an all-expenses-paid three-month tour of the universe.',
      },
      {
        name: 'CHARLIE',
        role: 'Fisherman from Delaware',
        bio: 'Scans positive for irregular brain waves, beer, and THC (“Impaired… but human”), decodes H2O + CO2 + C2H5OH as lager, and gets his bad knee healed by Blatoo.',
      },
      {
        name: 'AGENTS SMITH & JONES',
        role: 'Space Force · Contact Team B9',
        bio: 'Arrive in black tactical suits to scan humans and sand fleas alike—torn between greeting visitors with cherubic choirs or zapping them on sight.',
      },
      {
        name: 'BLATOO',
        role: 'Green Extraterrestrial Visitor',
        bio: 'Arrived aboard Elon Musk’s orbiting Tesla Roadster armed with only three English words (“Blatoo… Blavada… Beer”), looking for cold Budweiser and 1960s TV star Barbara Eden.',
      },
      {
        name: 'SUMMER',
        role: 'Surfer & Nature Girl',
        bio: 'Teaches Blatoo the graceful sandhill crane mating dance on the beach while JoAnne negotiates interstellar travel.',
      },
      {
        name: 'JAMES (WORTHINGTON III)',
        role: 'Linguistics Professor',
        bio: 'Cracks Blatoo’s final transmission—discovering aliens already landed on Earth decades ago: “Haven’t you ever noticed a blinking yellow traffic light?”',
      },
      {
        name: 'ELON MUSK & SIRI',
        role: 'SpaceX Pioneer & Phone Assistant',
        bio: 'Elon loads Blatoo and the Roadster onto Falcon Heavy for the return launch while Siri insists Mr. Ed questions mean “Shower heads.”',
      },
    ],
    closingReflection:
      '“Our lager, which art in barrels, hallowed be thy drink… and wait until JoAnne sends a postcard from Orion!”',
    productionNotes: [
      'Play 3 in Six Funny Plays · Volume I (Pages 77–113), spanning Acts I, II, and III.',
      'Follows Contact Team B9, alien visitor Blatoo’s healing touch, the sandhill crane dance, and Falcon Heavy’s launch.',
      'Reunites Pompano Point favorites Mel, JoAnne, Charlie, Summer, James, and Elon Musk.',
    ],
    scenes: [
      {
        id: 'il-s1',
        soundMood: 'stage',
        narrationTop: [
          'ACT I — Morning by the water near Cape Canaveral. JOANNE reports weird deep-space signals at Canaveral Space Center, while CHARLIE spots a Tesla parked out front—and everyone debates Gilligan’s Island, My Favorite Martian, and how Mr. Ed learned to talk.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_12__2__cb82c69a.png',
        imageCrop: 'square',
        caption: 'Act I · Mel & JoAnne Spot Weird Signals From Cape Canaveral',
        bubbles: [
          {
            id: 'il-b1',
            text: 'They’re picking up a strange signal from outer space. They say it might be a sign of intelligent life. — So why are they sending it to us?',
            speaker: 'JoAnne & Mel',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'il-b2',
            text: 'Hey Siri, how was Mr. Ed able to talk? — Shower heads… searching. — No! Siri, talking horses! — Walking courses… searching.',
            speaker: 'Mel & Siri',
            variant: 'light',
            align: 'right',
          },
        ],
      },
      {
        id: 'il-s2',
        soundMood: 'spotlight',
        narrationTop: [
          'AGENTS SMITH and JONES rush in to scan Site A1A for transmogrification—testing MEL, JOANNE, CHARLIE, and even MEL’s prize sand flea.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_15_d0855365.png',
        imageCrop: 'square',
        caption: 'Act I · Space Force Agents Smith & Jones Scan the Sand Flea',
        bubbles: [
          {
            id: 'il-b3',
            text: 'Are you an alien? — No, I’m from Delaware. — Scan results: Irregular brain waves. High alcohol content. Traces of THC. Impaired… but human.',
            speaker: 'Agent Smith, Charlie & Jones',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'il-b3b',
            text: 'Can I interest you folks in some sand fleas? Scan it! — Carbon-based. Crustacean. Threat level – Zero.',
            speaker: 'Mel & Agent Smith',
            variant: 'light',
            align: 'right',
          },
        ],
      },
      {
        id: 'il-s3',
        soundMood: 'comedy',
        narrationTop: [
          'ACT II — Cape Canaveral traces the prime-number grid coordinates—27.92° N, -80.48° W—straight to Site A1A, followed by the alien chemical formula for beer: H2O, CO2, and C2H5OH. Soon the green visitor BLATOO steps onto the sand, heals Charlie’s bad knee, revives a dead sand flea, and learns the sandhill crane mating dance with SUMMER!',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_13__2__4b30b9e8.png',
        imageCrop: 'square',
        caption: 'Acts I & II · Site A1A Coordinates & Deep Space Transmission',
        bubbles: [
          {
            id: 'il-b4',
            text: 'H2O, CO2, and C2H5OH. — That’s beer. Give us this day our foamy head… forever and ever, barmen!',
            speaker: 'Agent Jones & Charlie',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'il-b5',
            text: 'Blatoo… Blavada… Beer. — Look! He tapped Charlie’s knee and brought Mel’s dead sand flea right back to life!',
            speaker: 'Blatoo & Summer',
            variant: 'light',
            align: 'right',
          },
        ],
        interactiveChoice: {
          prompt: 'Blatoo’s Falcon Heavy ride home is fueling up. How do you handle First Contact?',
          options: [
            {
              id: 'beer',
              label: 'Crack open cold Budweisers for Blatoo & Contact Team B9',
              reflection:
                'Turns out the three most universal words in the cosmos are “Blatoo,” “Blavada,” and “Beer.”',
            },
            {
              id: 'tour',
              label: 'Let JoAnne board Blatoo’s saucer for a 3-month tour of the universe',
              reflection:
                'Leave a note on the bait cooler for Mel—the real estate broker just expanded her territory to Andromeda.',
            },
            {
              id: 'traffic-light',
              label: 'Ask linguist James what Blatoo meant about blinking yellow lights',
              reflection:
                '“Why else would half of Florida slow down at green and gun it through amber?” Aliens have been here since 1967.',
            },
          ],
        },
      },
      {
        id: 'il-s4',
        soundMood: 'encore',
        narrationTop: [
          'ACT III — ELON MUSK loads Blatoo and his space Roadster onto Falcon Heavy for liftoff. Linguist JAMES decodes Blatoo’s final revelation—extraterrestrials have quietly lived among Floridians for decades—just as JOANNE steps aboard for a three-month sightseeing tour of the universe!',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_14__2__c0271c96.png',
        imageCrop: 'square',
        caption: 'Acts II & III · First Contact & Cosmic Liftoff at Site A1A',
        bubbles: [
          {
            id: 'il-b6',
            text: 'If they don’t bring wallets, I only take cash and major credit cards! Wait—JoAnne, where are you going?! — Three months around the Milky Way, Mel! Feed the sand fleas!',
            speaker: 'Mel & JoAnne',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'il-b8',
            text: 'He said we landed years ago—haven’t you noticed the blinking yellow traffic light? Repeat, Site A1A is clear.',
            speaker: 'James & Agent Smith',
            variant: 'light',
            align: 'center',
          },
        ],
      },
    ],
  },
  {
    id: 'i-dream-of-jimmy',
    route: '/i-dream-of-jimmy',
    playNumber: 'Vol. I · Play 4',
    title: 'I Dream of Jimmy',
    subtitle: 'A deserted Florida island, two stranded astronauts, and one Wi-Fi enabled Wish Accomplishment Coordinator.',
    company: 'SUNSHINE AND SINKHOLES · SIX FUNNY PLAYS · VOLUME I',
    credits: 'Written by Clark Semmes · Volume I, Play 4',
    venue: 'Deserted Island East of Melbourne Beach · Pyramids · White House Rose Garden',
    showDates: 'Acts I & II · Complete Stage Comedy',
    tickets: 'Maximum Three Wishes Per Year · Read Bottle Owner’s Manual (p. 72)',
    summary:
      'After a Blue Origin satellite bumps their re-entry capsule 100 miles off course onto a deserted island east of Melbourne Beach, astronauts Major Toni Nelson and Major Rosa Healy uncork a magic bottle—summoning disheveled multitasking WAC Jimmy, retired genie Jeannie from The Villages, Colonel Bellows Jr., President Joanne Smith, and Jeff Bezos.',
    theme: THEME_MAP['/i-dream-of-jimmy'],
    posterImage: '/assets/aistudio/Rectangle_2__1__8ca49625.png',
    backdropImage: '/assets/aistudio/image_c077594b.png',
    backdropMood: 'genie-beach',
    heroAtmosphere: 'genie-mist',
    heroVisualImage: '/assets/aistudio/image_619310cd.png',
    featuredCast: ['Major Toni Nelson', 'Major Rosa Healy', 'Jimmy (WAC v3.2)', 'Jeannie', 'Col. Bellows Jr.', 'Jeff Bezos', 'Pres. Joanne Smith'],
    ambientFreq: 196.0,
    settingText:
      'A small, seemingly deserted island off the coast of Florida, due east of Melbourne Beach—within binocular view of surfers, fishermen, a blinking yellow light, and a Town Star gas station. Two astronauts drag an orange lifeboat onto the sand.',
    characters: [
      {
        name: 'MAJOR TONI NELSON',
        role: 'NASA Astronaut',
        bio: 'Daughter of famed astronaut Anthony (Tony) Nelson. Inherited a mysterious bottle with great power—and eventually unlocks her own genie heritage to save Rosa.',
      },
      {
        name: 'MAJOR ROSA HEALY',
        role: 'NASA Astronaut',
        bio: 'Niece of famed astronaut Roger Healy. Briefly turned into an adorable Cockapoo by Jimmy—and later returns nearly all human, minus one enthusiastic wagging tail.',
      },
      {
        name: 'JEANNIE',
        role: 'Retired Genie (Version 1.0)',
        bio: 'Retired to a pool & mahjong club in The Villages, smoking by the water until her daughter Toni summons her back into the wish business.',
      },
      {
        name: 'JIMMY',
        role: 'Wish Accomplishment Coordinator (WAC · Version 3.2)',
        bio: 'More powerful than Jeannie, juggling 14 bottle holders from his Wi-Fi enabled Wish Fulfillment Center—while letting mustard stains and personal hygiene slide.',
      },
      {
        name: 'COLONEL ALFRED BELLOWS JR.',
        role: 'Air Force Officer',
        bio: 'Deeply suspicious of Majors Nelson & Healy—until he witnesses Blue Origin and Bezos Island firsthand.',
      },
      {
        name: 'JEFF BEZOS',
        role: 'CEO of Amazon & Blue Origin',
        bio: 'Desperately craves a genie bottle—until his very first wish backfires straight onto a Martian potato farm.',
      },
      {
        name: 'JOANNE SMITH',
        role: 'President of the United States',
        bio: 'Awards Majors Toni Nelson and Rosa Healy the Presidential Medal of Freedom in the White House Rose Garden.',
      },
    ],
    closingReflection:
      '“Packages delivered 10 seconds before you realize you want something—and once you go WAC, you never go back.”',
    productionNotes: [
      'Play 4 in Six Funny Plays · Volume I (Pages 115–151), spanning Acts I & II.',
      'Features astro-tinis, a Cockapoo astronaut transformation, Amazon pre-thought delivery, and Jeff Bezos exiled to Mars eating potatoes.',
      'Stars Toni Nelson, Rosa Healy, Jimmy (WAC v3.2), Jeannie (v1.0), Colonel Bellows Jr., Jeff Bezos, and President Joanne Smith.',
    ],
    scenes: [
      {
        id: 'jd-s1',
        soundMood: 'stage',
        narrationTop: [
          'ACT I — After escaping a sinking re-entry capsule, TONI and ROSA drag their orange life raft onto a deserted island due east of Melbourne Beach. Drinking vodka Tang “astro-tinis,” Toni reluctantly rubs her father’s bottle—summoning a mustard-stained, hot-dog-waving Wish Accomplishment Coordinator named JIMMY.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/Rectangle_2__1__8ca49625.png',
        caption: 'Act I · Summoning Jimmy (WAC Version 3.2)',
        bubbles: [
          {
            id: 'jd-b1',
            text: 'Genie? Honey, that term went out of use years ago. I am a Wish Accomplishment Coordinator, or WAC for short. Take a number—you are #122.',
            speaker: 'Jimmy',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'jd-b2',
            text: 'Oh my god! Did you just turn Rosa into a Cockapoo?! — Enough! I wish to speak with my old genie. Right here. Right now!',
            speaker: 'Toni',
            variant: 'light',
            align: 'right',
          },
          {
            id: 'jd-b2b',
            text: 'Toni Nelson? Look at you! I’m out of the wish-granting business—I retired to The Villages. You look like hell, Jimmy. — Standards have really slipped!',
            speaker: 'Jeannie',
            variant: 'dark',
            align: 'left',
          },
        ],
      },
      {
        id: 'jd-s2',
        soundMood: 'comedy',
        narrationTop: [
          'ACT II — Using Wish #2 to rescue the sinking capsule and Wish #3 to get Jimmy a clean shirt, Toni runs out of wishes right as COLONEL BELLOWS and gun-toting JEFF BEZOS arrive on “Bezos Island.” Toni surrenders the bottle—and Bezos immediately wishes to live on Mars. Meanwhile, JEANNIE reveals she is Toni’s mother, helping Toni turn Rosa back (mostly, minus the tail).',
        ],
        panelType: 'stage-svg',
        svgMotif: 'beach-stage',
        bubbles: [
          {
            id: 'jd-b3',
            text: 'Bow before me you fools! I wish to be the first person to live on Mars! — Where is Bezos? — Mars. He can grow potatoes like Matt Damon did in The Martian!',
            speaker: 'Jeff Bezos & Jimmy',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'jd-b4',
            text: 'Who will run Amazon while Bezos is on Mars? — I’ll do it! Packages delivered 10 seconds before you realize you want something!',
            speaker: 'Colonel Bellows & Jimmy',
            variant: 'light',
            align: 'right',
          },
          {
            id: 'jd-b4b',
            text: 'Toni, I am your mother. We named you Toni with an “I” after your father. Now see if you can use your genie magic to turn your friend back into a person!',
            speaker: 'Jeannie',
            variant: 'dark',
            align: 'left',
          },
        ],
        interactiveChoice: {
          prompt: 'Jimmy now runs Amazon & Beyond while Bezos farms Mars potatoes. Which Act II twist steals the night?',
          options: [
            {
              id: 'pre-thought',
              label: 'Amazon “pre-thought delivery” drops an engagement ring & White House call',
              reflection:
                'Delivered 10 seconds before you even know you want it—whether it’s three pounds of coffee or an engagement ring by the pyramids.',
            },
            {
              id: 'mars-potatoes',
              label: 'Jeff Bezos escaping Mars after a whole year of dry potatoes',
              reflection:
                'He had to bribe Elon Musk $1 billion for a ride home without any sour cream!',
            },
            {
              id: 'rosa-tail',
              label: 'Major Rosa Healy biting the Presidential Medal of Freedom like a puppy',
              reflection:
                'Eight adopted dogs and one stubborn lingering tail—still totally normal, unless somebody yells “Fetch!”',
            },
          ],
        },
      },
      {
        id: 'jd-s3',
        soundMood: 'encore',
        narrationTop: [
          'ACT II, SCENES 1 & 2 — Over falafel overlooking Egypt’s pyramids, Jimmy proposes—after agreeing to raise Amazon wages, make packaging recyclable, and buy a palace cheaper than South Florida. A year later in the White House Rose Garden, PRESIDENT JOANNE SMITH awards Toni and Rosa the Medal of Freedom—until BEZOS crashes the party!',
        ],
        panelType: 'poster-detail',
        imageSrc: '/assets/aistudio/Rectangle_2__1__8ca49625.png',
        imageCrop: 'close-upper',
        caption: 'Act II Finale · Rose Garden & Mars Revenge',
        bubbles: [
          {
            id: 'jd-b5',
            text: 'Do you have any idea what it’s like to eat nothing but dry starch turds for a whole year without sour cream?! I bribed Elon Musk $1 billion to fly me home!',
            speaker: 'Jeff Bezos',
            variant: 'light',
            align: 'center',
          },
        ],
      },
    ],
  },
  {
    id: 'the-square-grouper',
    route: '/square-grouper',
    playNumber: 'Vol. I · Play 5',
    title: 'The Square Grouper',
    subtitle: 'Dawn after a coastal storm, a $1 million "square grouper," an Apple AirTag parrot, Grandma Gangsters, and Taylor Swift.',
    company: 'SUNSHINE AND SINKHOLES · SIX FUNNY PLAYS · VOLUME I',
    credits: 'Written by Clark Semmes · Volume I, Play 5',
    venue: 'A Quiet Florida Beach at Dawn After a Heavy Storm',
    showDates: 'Acts I, II & III · Complete Stage Comedy',
    tickets: 'One Million Dollars of Driftwood Cargo · Finders Keepers?',
    summary:
      'After an overnight squall, songwriter Pirate Bill and his Giant Patagonian Mountain Parrot, Pete, haul a tightly wrapped "square grouper" weed bale ashore—sparking a manic chase between dental hygienist Kate, Officer Krumke, inept mobsters Sammy and Jimmy, Grandma Gangsters Mildred & Claudia, a euphoric beach bonfire, and Taylor Swift dropping by to sign Bill.',
    theme: THEME_MAP['/square-grouper'],
    posterImage: '/assets/aistudio/Rectangle_6__1__e5aa00e1.png',
    backdropImage: squareGrouperBackdrop,
    backdropMood: 'coastal-teal',
    heroAtmosphere: 'ocean-tides',
    heroVisualImage: squareGrouperBackdrop,
    featuredCast: ['Pirate Bill', 'Kate', 'Pete the Parrot', 'Steve', 'Mildred & Claudia', 'Officer Krumke', 'Sammy & Jimmy', 'Taylor Swift'],
    ambientFreq: 146.83,
    settingText:
      'Dawn after a night of storms on a quiet Florida beach littered with seaweed and driftwood. Off to the side rests a tightly taped watertight bale—a classic Florida “square grouper”—and a bright red cooler.',
    characters: [
      {
        name: 'PIRATE BILL',
        role: 'Beachcomber & Songwriter (45)',
        bio: 'Friendly beach rat in dirty shorts and a pirate shirt who collects sea shells, composes ditties for Taylor Swift, and decides his $1M square grouper belongs to the universe.',
      },
      {
        name: 'KATE',
        role: 'Dental Hygienist (42)',
        bio: 'Overly dramatic but sharp-witted beachgoer in a wetsuit looking for waves to ride—whose misunderstanding about “jumping” fisherman Steve sets half the beach spinning.',
      },
      {
        name: 'PETE THE PARROT',
        role: 'Giant Patagonian Mountain Parrot',
        bio: 'Smart-mouthed feathered accomplice who gets outfitted with an Apple AirTag and kidnapped by desperate New York mobsters.',
      },
      {
        name: 'STEVE',
        role: 'Early-Morning Fisherman',
        bio: 'Just wants calm water and breakfast before the tide turns—and unwittingly triggers Kate’s wildest misconception.',
      },
      {
        name: 'MILDRED (74) & CLAUDIA (75)',
        role: 'Grandma Gangsters',
        bio: 'Retired mob matriarchs from The Villages (in town between selling artisanal green scrunchies and bridge club) who flatly refuse to fence hot beach weed and order the boys to burn it.',
      },
      {
        name: 'OFFICER KRUMKE (KRUPKE)',
        role: 'Local Beat Officer',
        bio: 'Inspects Bill’s red cooler (“Lunch” / “Bait”), draws down on the mob in Act II—and winds up blissfully baked downwind of the evidence bonfire.',
      },
      {
        name: 'SAMMY “THE BULLDOG” GAMBINO & JIMMY BONANNO',
        role: 'Mob Enforcers',
        bio: 'Two inept tough guys in too-hot suits following Pete’s squawking trail right into a cloud of smoke—and discovering sudden peace with Officer Krumke.',
      },
      {
        name: 'TAYLOR SWIFT',
        role: 'Global Superstar',
        bio: 'Turns up on the turtle-nesting sand one month later in Act III to buy Pirate Bill’s catchy ditties for her next album.',
      },
    ],
    closingReflection:
      'Never burn a million-dollar square grouper downwind of your own shootout—and always keep writing ditties in case Taylor Swift walks past the turtle nests.',
    productionNotes: [
      'Play 5 in Six Funny Plays · Volume I (Pages 153–191), spanning Acts I, II, and III.',
      'Features Pirate Bill, Pete the Parrot’s AirTag caper, Grandma Gangsters Mildred & Claudia, and Officer Krumke.',
      'Concludes one month later during sea-turtle nesting season with a surprise cameo from Taylor Swift.',
    ],
    scenes: [
      {
        id: 'sg-s1',
        soundMood: 'curtain',
        narrationTop: [
          'ACT I — Dawn breaks over storm-tossed seaweed. PIRATE BILL and PETE THE PARROT discover a watertight $1 million bale of coastal cargo just as wetsuit-clad KATE wanders down looking for waves—and OFFICER KRUMKE zeroes in on Bill’s red cooler.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/Rectangle_6__1__e5aa00e1.png',
        caption: 'Act I · The Square Grouper Washes Ashore',
        bubbles: [
          {
            id: 'sg-b1',
            text: 'That is not a red snapper, Bill. It’s wrapped in burlap and duck tape! — Shh! Keep your voice down before Officer Krumke asks what’s inside the cooler!',
            speaker: 'Kate & Pirate Bill',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'sg-b2',
            text: 'Wait—did fisherman Steve just say he was planning on “jumping” right here? — Relax, Kate! He meant jumping tarpon!',
            speaker: 'Kate & Pirate Bill',
            variant: 'light',
            align: 'right',
          },
        ],
      },
      {
        id: 'sg-s2',
        soundMood: 'comedy',
        narrationTop: [
          'ACT II — When mobsters SAMMY “THE BULLDOG” GAMBINO and JIMMY BONANNO come hunting their missing bale, Bill clips an Apple AirTag to PETE THE PARROT to lure them off track. Meanwhile, Grandma Gangsters MILDRED and CLAUDIA veto fencing the weed—telling Bill to torch the whole bale in a driftwood bonfire right as cops and mobsters draw weapons!',
        ],
        panelType: 'stage-svg',
        svgMotif: 'beach-stage',
        bubbles: [
          {
            id: 'sg-b3',
            text: 'We’re retired! We sell green scrunchies at The Villages now! Burn the evidence before the feds show up!',
            speaker: 'Claudia & Mildred',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'sg-b4',
            text: 'Drop the weapon, Gambino! Wait… why does this smoke smell so good? Hey Jimmy, put down the pistol and grab some Doritos!',
            speaker: 'Officer Krumke & Sammy',
            variant: 'light',
            align: 'right',
          },
        ],
        interactiveChoice: {
          prompt: 'The bonfire wind just shifted straight toward Officer Krumke and the mob. How does Act II resolve?',
          options: [
            {
              id: 'airtag-pete',
              label: 'Track Pete the Parrot’s AirTag before Sammy teaches him profanity',
              reflection:
                'Pete squawks every mob passphrase back at them in stereo—while Krumke’s cruiser backup forgets why they even drove to the beach.',
            },
            {
              id: 'bonfire',
              label: 'Let everyone breathe in the driftwood campfire peace treaty',
              reflection:
                'Cops, pirates, dental hygienists, and Brooklyn wise guys unite over munchies before the embers even cool.',
            },
            {
              id: 'scrunchies',
              label: 'Invest in Mildred & Claudia’s Villages green-scrunchie empire',
              reflection:
                'Ninety percent margin, zero indictments, and home by 4 PM for early-bird prime rib.',
            },
          ],
        },
      },
      {
        id: 'sg-s3',
        soundMood: 'encore',
        narrationTop: [
          'ACT III — One month later under sea-turtle nesting flags, Kate admires the quiet morning shoreline with Bill—until TAYLOR SWIFT strolls down the sand wanting to record Pirate Bill’s catchy ditties!',
        ],
        panelType: 'poster-detail',
        imageSrc: '/assets/aistudio/Rectangle_6__1__e5aa00e1.png',
        imageCrop: 'close-upper',
        caption: 'Act III · Sea Turtles & Taylor Swift Encore',
        bubbles: [
          {
            id: 'sg-b5',
            text: 'Excuse me—are you the Pirate Bill who wrote “Saltwater Scrunchie”? My label wants three verses by Friday!',
            speaker: 'Taylor Swift',
            variant: 'light',
            align: 'center',
          },
        ],
      },
    ],
  },
  {
    id: 'hoa',
    route: '/hoa',
    playNumber: 'Vol. I · Play 6',
    title: 'HOA',
    subtitle: 'Alligator Acres bylaws, spying lawn drones, swamp moonshine, and two mutant fraternity gators.',
    company: 'SUNSHINE AND SINKHOLES · SIX FUNNY PLAYS · VOLUME I',
    credits: 'Written by Clark Semmes · Volume I, Play 6',
    venue: 'Back Porch at Alligator Acres · Aquafina Condominium Complex, Pompano Point',
    showDates: 'Acts I, II & III · Welcome to The Florida Zone',
    tickets: '25 lb. Pet Limit Strictly Enforced by Drone (Until Gunther Wins)',
    summary:
      'Rod Serling introduces "The Florida Zone" at Alligator Acres, where tyrannical condo president Cornelius Barrington enforces three-inch grass rules with flying drones and kidnaps Mr. Puddles for exceeding the 25-pound limit by four ounces—until Gunther, Lucas, surfer Marxist-Buddhist Karr Bodhi, combustible moonshine, and two UF-frat Alligator Mutants topple the HOA radio tower.',
    theme: THEME_MAP['/hoa'],
    posterImage: '/assets/aistudio/Rectangle_9_001ec886.png',
    backdropImage: hoaCondoBackdrop,
    backdropMood: 'swamp-hoa',
    heroAtmosphere: 'hoa-radar',
    heroVisualImage: hoaCondoBackdrop,
    featuredCast: ['Gunther & Bridget', 'Lucas & Elsa', 'Cornelius Barrington', 'Karr Bodhi', 'Mr. Puddles', 'Alligator Mutants', 'Rod Serling'],
    ambientFreq: 130.81,
    settingText:
      'Back porch of a ground-floor condo at Alligator Acres inside the Aquafina Condominium Complex in Pompano Point, Florida. A towering HOA broadcast antenna looms overhead, flanked by surveillance loudspeakers and strictly manicured three-inch turf.',
    characters: [
      {
        name: 'GUNTHER & BRIDGET LINDQUIST',
        role: 'Condo Rebels (Gunther = “Double D”)',
        bio: 'Fed up with HOA tyranny after Gunther (“Drunk & Disorderly”) and Bridget team up with neighbors to free Mr. Puddles and run an insurgent condo board campaign.',
      },
      {
        name: 'LUCAS & ELSA JOHANSSON',
        role: 'Neighbors (“The Juice Man”)',
        bio: 'Lucas brews high-octane Florida Swamp Juice moonshine so combustible it doubles as structural demolition fuel against oppressive radio towers.',
      },
      {
        name: 'CORNELIUS BARRINGTON',
        role: 'HOA Board President',
        bio: 'Pompous bylaw tyrant measuring blades of grass to the millimeter, piloting yard drones, and sentencing pets over 25 pounds to Fat Doggy Boot Camp.',
      },
      {
        name: 'KARR BODHI',
        role: 'Surfer Buddhist-Marxist Resistance Leader',
        bio: 'Guides Alligator Acres residents toward peaceful anarchy—mostly by serenely siding with the mutating reptiles.',
      },
      {
        name: 'MR. PUDDLES',
        role: '25 lb. 4 oz. Designer Dog',
        bio: 'Four tiny ounces over the condo weight ceiling—shreds an invading HOA surveillance drone in Act I before being dognapped to Fat Doggy Boot Camp.',
      },
      {
        name: 'ALLIGATOR MUTANTS #1 & #2',
        role: 'Alligator + UF Frat Boy Hybrids',
        bio: 'Crossbred half-gator, half University of Florida frat bros who carry Barrington off stage and finally win full condo voting rights.',
      },
      {
        name: 'ROD SERLING, MAGGIE, GOLFER & LANDSCAPER',
        role: 'Narrator & Pompano Point Locals',
        bio: 'Serling frames the madness from “The Florida Zone” while realtor Maggie (Marge) tries to close units before the dynamite blows.',
      },
    ],
    closingReflection:
      'Welcome back from The Florida Zone—where drones are grounded, Mr. Puddles eats full treats, and the Alligator Mutants always vote Aye.',
    productionNotes: [
      'Play 6 in Six Funny Plays · Volume I (Pages 193–230), spanning Acts I, II, and III.',
      'Opens with Rod Serling narrating “The Florida Zone” beneath Alligator Acres’ surveillance tower.',
      'Culminates in Lucas’s combustible Swamp Juice demolition, mutant revolution, and President Gunther’s bylaw reform.',
    ],
    scenes: [
      {
        id: 'hoa-s1',
        soundMood: 'curtain',
        narrationTop: [
          'ACT I — ROD SERLING steps into the spotlight to welcome everyone to “The Florida Zone.” Outside Alligator Acres, loudspeakers bark grass-height warnings and surveillance drones buzz the porch—until 25 lb. 4 oz. MR. PUDDLES leaps up and shreds a drone in mid-air!',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/Rectangle_9_001ec886.png',
        caption: 'Act I · Welcome to The Florida Zone at Alligator Acres',
        bubbles: [
          {
            id: 'hoa-b1',
            text: 'The covenant clearly states lawn blades may not exceed three inches—and domestic companions must weigh under twenty-five pounds!',
            speaker: 'Cornelius Barrington',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'hoa-b2',
            text: 'He’s twenty-five pounds and four ounces after dinner! Wait—where did Barrington take Mr. Puddles?! — Fat Doggy Boot Camp!',
            speaker: 'Bridget & Gunther',
            variant: 'light',
            align: 'right',
          },
        ],
      },
      {
        id: 'hoa-s2',
        soundMood: 'comedy',
        narrationTop: [
          'ACT II — Armed with KARR BODHI’s revolutionary chants and LUCAS “THE JUICE MAN” JOHANSSON’s ultra-proof Florida Swamp Juice moonshine, the porch rebellion rigs dynamite to topple the HOA’s loudspeaker tower once and for all!',
        ],
        panelType: 'stage-svg',
        svgMotif: 'marquee-board',
        bubbles: [
          {
            id: 'hoa-b3',
            text: 'Grab a mason jar of Florida Swamp Juice—it’s got enough octane to put that radio tower into low Earth orbit!',
            speaker: 'Lucas Johansson',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'hoa-b4',
            text: 'Bro—is this still a condo board meeting or are we chugging Swamp Juice with two seven-foot UF frat gators?!',
            speaker: 'Alligator Mutants #1 & #2',
            variant: 'light',
            align: 'right',
          },
        ],
        interactiveChoice: {
          prompt: 'Barrington locked Mr. Puddles in Fat Doggy Boot Camp. How do we reclaim Alligator Acres?',
          options: [
            {
              id: 'swamp-juice',
              label: 'Ignite Lucas’s Swamp Juice & dynamite beneath the broadcast tower',
              reflection:
                'BOOM! Down goes the loudspeaker mast, freeing every porch light and garden gnome in Pompano Point.',
            },
            {
              id: 'mutants',
              label: 'Turn Alligator Mutants #1 & #2 loose on President Barrington',
              reflection:
                'The UF frat gators haul Barrington straight out of Section 4B—and immediately earn full voting rights on the condo board.',
            },
          ],
        },
      },
      {
        id: 'hoa-s3',
        soundMood: 'encore',
        narrationTop: [
          'ACT III — With the tower smoking in the yard and Alligator Mutants hauling Barrington away, GUNTHER is sworn in as the new HOA President—abolishing drones, scrapping pet weight limits, and granting Alligator Mutants full voting privileges.',
        ],
        panelType: 'poster-detail',
        imageSrc: '/assets/aistudio/Rectangle_9_001ec886.png',
        imageCrop: 'close-upper',
        caption: 'Act III · President Gunther & Mutant Enfranchisement',
        bubbles: [
          {
            id: 'hoa-b5',
            text: 'Submitted for your approval: a condo board where four extra ounces are legal, lawns grow wild, and half the quorum has tails.',
            speaker: 'Rod Serling · Finale',
            variant: 'light',
            align: 'center',
          },
        ],
      },
    ],
  },
  {
    id: 'sunshine-and-sinkholes',
    route: '/sunshine-and-sinkholes',
    playNumber: 'Volume I',
    title: 'Sunshine and Sinkholes',
    subtitle: 'Six Funny Plays About Florida — By Clark Semmes.',
    company: 'Clark Semmes · Six Funny Plays · Volume I',
    credits: 'Six Funny Plays About Florida · By Clark Semmes',
    venue: 'From neighborhood theater folk to storied community theaters',
    showDates: 'Volume I · Plays 1–6 Complete Collection',
    tickets: 'Outrageous goofiness that actors, directors, designers and audiences love',
    summary:
      'Clark Semmes writes plays brimming with sheer giddy fun wrapped in the Florida Man mystique. From flooded Key West diners to SpaceX buy-out pitches, orbiting Roadsters, genie bottles, million-dollar bales, and HOA rebellions, Volume I brings six wild comedies to life.',
    theme: THEME_MAP['/sunshine-and-sinkholes'],
    posterImage: '/assets/aistudio/Rectangle_12_649f99f8.png',
    backdropImage: '/assets/aistudio/image_6__4__eb89f338.png',
    backdropMood: 'sunshine-sinkholes',
    heroAtmosphere: 'stage-curtain',
    heroVisualImage: '/assets/aistudio/image_619310cd.png',
    featuredCast: ['The Waffle Hut', 'Hurricane Helga', 'Intelligent Life', 'I Dream of Jimmy', 'The Square Grouper', 'HOA'],
    ambientFreq: 155.56,
    closingReflection:
      'From neighborhood theater folk who say “let’s put on a play” to storied community theaters, these six plays set the stage for outrageous goofiness that actors, directors, designers and audiences love.',
    productionNotes: [
      'Complete Volume I anthology containing all six comedies set across Pompano Point and Key West.',
      'Features over-the-top space aliens, alligator mutants, misguided pirates, genies, and witness protection transplants.',
      'Built for both amateurs and professionals—from neighborhood theater folk to storied community theaters.',
    ],
    scenes: [
      {
        id: 'ss-s1',
        soundMood: 'curtain',
        narrationTop: [
          'Clark Semmes writes plays brimming with sheer giddy fun wrapped in the Florida Man mystique. No barriers exist for Clark’s creative and nutty conjurings.',
          'From wild and vivid characters to the fantastical and imaginative storylines, his quick plays bring total delight.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_6bc72a50.png',
        imageCrop: 'landscape',
        caption: 'Clark Semmes — Playwright',
        bubbles: [
          {
            id: 'ss-b1',
            text: '“Let’s put on a play!”',
            speaker: 'Neighborhood Theater Folk',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'ss-b2',
            text: 'No barriers exist for Clark’s creative and nutty conjurings.',
            speaker: 'The Florida Man Mystique',
            variant: 'light',
            align: 'right',
          },
        ],
      },
      {
        id: 'ss-s2',
        soundMood: 'comedy',
        narrationTop: [
          'Both amateurs and professionals can dig into the over-the-top space aliens, alligator mutants, misguided pirates, transplants courtesy of the witness protection program, and on and on.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/Rectangle_12_649f99f8.png',
        imageCrop: 'full',
        caption: 'Sunshine and Sinkholes · Six Funny Plays · Volume I',
        bubbles: [
          {
            id: 'ss-b3',
            text: 'Wait—did an alligator mutant just join the witness protection program with a space alien?',
            variant: 'dark',
            align: 'left',
          },
          {
            id: 'ss-b4',
            text: 'And a misguided pirate is directing the second act!',
            variant: 'light',
            align: 'right',
          },
        ],
        interactiveChoice: {
          prompt: 'Which wild character from Clark’s Volume I world are you stepping onstage as tonight?',
          options: [
            {
              id: 'aliens',
              label: 'Over-the-top space alien',
              reflection:
                'Pure fantastical delight—landing straight into Pompano Point with zero clue about Florida traffic.',
            },
            {
              id: 'gator',
              label: 'Alligator mutant',
              reflection:
                'Outrageous goofiness on two legs—ready to crash every community board meeting on the block.',
            },
            {
              id: 'pirates',
              label: 'Misguided pirate & witness protection transplant',
              reflection:
                'Wild, vivid, and fast-paced—everything actors, directors, designers, and audiences love.',
            },
          ],
        },
      },
      {
        id: 'ss-s3',
        soundMood: 'encore',
        narrationTop: [
          'From neighborhood theater folk who say “let’s put on a play” to storied community theaters, these plays set the stage for outrageous goofiness that actors, directors, designers and the audience love.',
        ],
        panelType: 'poster',
        imageSrc: '/assets/aistudio/image_619310cd.png',
        imageCrop: 'wide',
        caption: 'Astronauts & Genie — Clark Semmes Stage World',
        bubbles: [
          {
            id: 'ss-b5',
            text: 'Total delight from the first laugh to final curtain.',
            speaker: 'Clark Semmes · Volume I',
            variant: 'light',
            align: 'center',
          },
        ],
      },
    ],
  },
];

export const CAROUSEL_DESTINATIONS = PLAYS.map((p) => ({
  route: p.route,
  labelTag: p.playNumber,
  title: p.title,
  subtitle: p.subtitle,
  theme: p.theme,
  posterImage: p.posterImage,
}));
