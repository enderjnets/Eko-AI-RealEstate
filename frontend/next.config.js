/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  // All images use plain <img>. Disable the unused optimizer so private media cannot enter its shared cache.
  images: { unoptimized: true },
  async redirects() {
    // Short links for the profile field of each network, because the long
    // tagged URL cannot be pasted where it needs to go:
    //
    //   * TikTok only offers a website field on a business account.
    //   * Instagram refused the edit.
    //   * Several apps silently drop everything after the "?" when saving.
    //
    // A short path sidesteps all three: there is no query string to lose, the
    // profile shows something readable, and the tagging happens here, where it
    // is versioned and testable rather than typed into someone's phone.
    //
    // Next emits a temporary 307 here. A permanent redirect would be cached
    // hard by browsers, and the day the campaign changes we would be fighting
    // caches on devices we cannot reach.
    // `to` exists because a bio link is a bet on which page suits the person
    // arriving from that network, and the bet is not the same all year.
    //
    // Instagram's points at `/legends` as of 2-nov-2026, the owner's decision.
    // It went to the autumn guide from 18-sep (`/fall` read best: 63% average
    // scroll against 31% for the home page) until that guide expired with the
    // season. Measured on 2-nov: 1,613 profile visits in 30 days and 16 link
    // taps, from an audience the videos built — 87% of followers are 35+, 41%
    // in Denver, Lakewood, Arvada, Centennial and Federal Heights. People tap
    // the profile after a legend video, so the link continues the legends, and
    // `/legends` now opens with the Start-here block, Sell first, because that
    // audience is mostly people who already own a home here. The tagging does
    // not change: `utm_medium=bio` still tells a profile click from a caption
    // link.
    const bio = (network) => ({
      source: `/${network.short}`,
      destination:
        `${network.to || "/start"}?utm_source=${network.source}` +
        `&utm_medium=bio&utm_campaign=profile`,
      permanent: false,
    });

    // One short path per band of the autumn guide, so four Instagram pieces
    // that all send people to the same page can still be told apart.
    //
    // A caption is not a link: on Instagram the URL has to be TYPED, so a
    // tagged one is unusable and `/fall/1` is the whole trick. Written as a
    // redirect and not as a real `/fall/[n]` segment, which would publish four
    // indexable URLs carrying the same guide.
    //
    // The destination is relative, and that is safe HERE for a reason worth
    // naming rather than assuming: `/fall` and the bio destination `/start`
    // are public paths, so no middleware rule rewrites them and their queries
    // survive. If a destination ever stops being a public path, it has to
    // become absolute to the brand domain.
    // One short path per person who might share the site by hand.
    //
    // On 11-sep somebody posted the site on Facebook and it brought 26 real
    // sessions from Denver suburbs — the best day the site has had. Nobody
    // knows who did it, so it cannot be thanked, repeated, or asked for
    // again. A share carries no tag: whoever pastes the plain domain is
    // invisible, and `source=facebook` is the most the report can ever say.
    //
    // The content tag is the person's first name and not their initial. The
    // whole point of these is that somebody reads the breakdown weeks later
    // and knows what it means without a decoder ring; "n" needs one and
    // "natalia" does not. The short path stays a single letter because that
    // is the part a person has to type or remember.
    const partner = (person) => ({
      source: `/${person.short}`,
      destination:
        `/start?utm_source=partner&utm_medium=share&utm_content=${person.name}`,
      permanent: false,
    });

    const fall = (band) => ({
      source: `/fall/${band}`,
      destination:
        `/fall?utm_source=instagram&utm_medium=social` +
        `&utm_campaign=fall2026&utm_content=band${band}`,
      permanent: false,
    });

    // One short path per 3D legend, said aloud at the end of the video.
    //
    // Measured on 10-oct-2026: the 3D pieces are the only thing growing
    // (DIA 3,270 views on Instagram and 970 on YouTube; Buffalo Bill 1,615 on
    // Instagram), and they sent nobody to the site — `/start`, where every one
    // of their captions points, had no visit from 21-sep to 10-oct. Their link
    // is the long tagged one: on Instagram it cannot be tapped or typed, on
    // YouTube Shorts it sits in a description whose links stopped being
    // clickable in August 2023, and TikTok gives no bio link below 1,000
    // followers. A path a person can say back is the one door that opens on
    // all three, and the `/fall/1` paths are the only thing that ever brought
    // Instagram arrivals.
    //
    // It lands on `/start`, the page the caption already names, so the test
    // changes one thing: a typed path instead of a tagged one. The network is
    // unknowable for a typed URL, so the source says how it travelled
    // (`video`, counted as `other` by `source_of`, like `partner`) and the
    // campaign and content say which legend.
    // A legend whose own page has been seen and approved lands there
    // (`/legends/<slug>`, which continues the video); the others still land on
    // `/start`. Moving a slug into this list is the whole switch, and the tags
    // are the same either way, so the count of arrivals per video carries on.
    const LEGEND_PAGES = new Set(["colfax", "cheesman", "mollybrown", "unionstation", "georgetownloop", "confluencepark", "redrocks", "mint", "gateway", "abasin", "arsenal", "hotels", "adx", "cheyenne", "brownpalace", "sloanslake", "dia", "lookout", "mountfalcon", "clocktower"]);   // switched with the owner's yes, 11-oct-2026
    const legend = (slug) => ({
      source: `/${slug}`,
      destination:
        `${LEGEND_PAGES.has(slug) ? `/legends/${slug}` : "/start"}?utm_source=video&utm_medium=spoken` +
        `&utm_campaign=legends&utm_content=${slug}`,
      permanent: false,
    });

    return [
      bio({ short: "yt", source: "youtube" }),
      bio({ short: "tt", source: "tiktok" }),
      bio({ short: "ig", source: "instagram", to: "/legends" }),
      // Spelled-out aliases, for anywhere the two letters look like a typo.
      bio({ short: "youtube", source: "youtube" }),
      bio({ short: "tiktok", source: "tiktok" }),
      bio({ short: "instagram", source: "instagram", to: "/legends" }),
      partner({ short: "n", name: "natalia" }),
      partner({ short: "r", name: "robbie" }),
      partner({ short: "e", name: "ender" }),
      fall(1),
      fall(2),
      fall(3),
      fall(4),
      legend("colfax"),
      legend("cheesman"),
      legend("mollybrown"),
      legend("unionstation"),
      legend("georgetownloop"),
      legend("confluencepark"),
      legend("redrocks"),
      legend("mint"),
      legend("gateway"),
      legend("abasin"),
      // The video says "slash A-Basin": a viewer may type the hyphen. Same page, same tags.
      { ...legend("abasin"), source: "/a-basin" },
      legend("arsenal"),
      legend("hotels"),
      legend("adx"),
      legend("cheyenne"),
      legend("brownpalace"),
      legend("sloanslake"),
      legend("dia"),
      legend("lookout"),
      legend("mountfalcon"),
      legend("clocktower"),
      // "Home, in six pieces" (the exploded-house video) ends with "denverhomestory.com/build". It is not a legend, so it is
      // not in LEGEND_PAGES: it lands on `/start` (speak with an advisor) with the same video tags, utm_content=build.
      legend("build"),
      // The Instagram comment DM sends `/h/<piece>`: Instagram prints a link in full, and the long tagged one read as spam.
      // The tags must match backend `instagram_rules.build_link` on IG_COMMENT_DM_URL.
      {
        source: "/h/:piece(\\d{1,9})",
        destination: "/?intent=value&utm_source=instagram&utm_medium=dm&utm_campaign=home&utm_content=piece-:piece#consult",
        permanent: false,
      },
      {
        source: "/h/ig-:media(\\d{1,25})",
        destination: "/?intent=value&utm_source=instagram&utm_medium=dm&utm_campaign=home&utm_content=ig-:media#consult",
        permanent: false,
      },
    ];
  },
  async headers() {
    // Browsers that have seen the site over https keep to https for a year.
    // No includeSubDomains (the zone has other names) and no preload list:
    // both are hard to take back.
    return [{ source: "/:path*", headers: [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] }];
  },
  async rewrites() {
    return [
      {
        // The frontend is reached at multiple origins (LAN 10.0.0.240:3004,
        // Tailscale 100.88.47.99:3004, future Cloudflare). To keep one API URL
        // that works from all of them, we proxy /api/* to the backend service
        // inside the Docker network. Clients always hit a relative /api path.
        source: "/api/:path*",
        destination: `${process.env.INTERNAL_API_URL || "http://backend:8000"}/api/:path*`,
      },
    ];
  },
};

module.exports = nextConfig;
