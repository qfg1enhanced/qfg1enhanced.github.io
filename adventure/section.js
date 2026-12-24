function renderAdventure({ jsx, jsxs }) {
  const highlights = [
    {
      title: "New Stories and Quests",
      icon: "50% 0%",
      text: "Discover additional adventures, unexpected encounters, and mysteries woven into the world of Spielburg. Some familiar characters may have more to tell than you remember."
    },
    {
      title: "New Characters",
      icon: "100% 0%",
      text: "Meet new inhabitants, each with their own stories, personalities, secrets, and reasons for being part of the adventure."
    },
    {
      title: "New Creatures and Monsters",
      icon: "0% 0%",
      text: "The wilderness holds new dangers and unusual encounters. Not every creature is necessarily an enemy, and not every challenge must be solved through combat."
    },
    {
      title: "A New Valley to Explore",
      icon: "50% 100%",
      text: "Beyond the familiar paths lies another valley, with new locations, mysteries, and discoveries waiting for curious adventurers."
    },
    {
      title: "More Challenges, More Points",
      icon: "0% 100%",
      text: "The maximum achievable score has been expanded to reflect the additional quests, interactions, discoveries, and challenges introduced by the MOD."
    },
    {
      title: "Familiar World, New Possibilities",
      icon: "100% 100%",
      text: "Revisit familiar locations and characters, discover additional dialogue, and explore alternative interactions inspired by the spirit of the original adventure. You can even step into new rooms in buildings you thought you knew by heart."
    }
  ];

  const scenes = [
    {
      image: "bridge",
      title: "A Shortcut",
      alt: "The hero at a log bridge over a ravine in the snowy mountains.",
      caption: "Two logs, one ravine. Apparently the bridge was on a budget."
    },
    {
      image: "cabin",
      title: "The Ranger’s Cabin",
      alt: "The hero outside a timber cabin among snow-covered pines.",
      caption: "A warm fire, a new story and a perfectly good excuse to get out of the snow."
    },
    {
      image: "fountain",
      title: "The Mountain Fountain",
      alt: "The hero beside a stone fountain in a grassy clearing surrounded by rocks.",
      caption: "Who carried that statue all the way up here? Now there’s a quest."
    }
  ];

  return jsxs("section", {
    className: "adventure",
    "aria-labelledby": "adventure-title",
    children: [
      jsxs("header", {
        children: [
          jsx("h2", { id: "adventure-title", children: "Beyond the Original Adventure" }),
          jsx("p", { className: "adventure-subtitle", children: "The Spielburg you remember still has stories left to tell." }),
          jsx("p", { children: "Quest for Glory I Enhanced is more than a collection of visual improvements and bug fixes. It expands the original adventure with new stories, characters, creatures, mysteries, and places to explore, while preserving the spirit, charm, and atmosphere of the classic EGA game." }),
          jsx("p", { children: "Some of these additions were inspired by ideas I imagined while playing the game as a child. Others are my personal interpretations of possibilities that could not be fully explored in the original adventure." }),
          jsx("p", { children: "This is not an attempt to replace the original game, but a personal tribute to it — an invitation to return to a familiar world and discover that there may still be a few surprises waiting." })
        ]
      }),
      jsx("h3", { children: "What's waiting for you?" }),
      jsx("div", {
        className: "screenshot-grid",
        children: highlights.map(({ title, icon, text }) => jsxs("article", {
          children: [
            jsxs("h4", {
              children: [
                jsx("span", { className: "adventure-icon", "aria-hidden": true, style: { backgroundPosition: icon } }),
                title
              ]
            }),
            jsx("p", { children: text })
          ]
        }, title))
      }),
      jsx("h3", { children: "A glimpse of the mystery" }),
      jsx("div", {
        className: "screenshot-grid",
        children: scenes.map(({ image, title, alt, caption }) => jsxs("figure", {
          children: [
            jsx("img", { src: "/adventure/" + image + ".png", alt, loading: "lazy" }),
            jsxs("figcaption", {
              className: "slot-caption",
              children: [jsx("strong", { children: title }), jsx("span", { children: caption })]
            })
          ]
        }, image))
      }),
      jsx("p", {
        className: "adventure-closing",
        children: "Some secrets were never discovered. Some stories were never told. Perhaps it's time to return to Spielburg and see what you've been missing."
      })
    ]
  });
}
