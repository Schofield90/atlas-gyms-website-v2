"use client";

import { ScrollReveal, StaggerContainer, StaggerItem } from "@/components/ScrollReveal";

interface ReviewsSectionProps {
  location: "harrogate" | "york";
}

const reviews = {
  harrogate: [
    {
      name: "Sarah T.",
      text: "Atlas completely changed my life. The supportive community and expert coaching helped me lose 2 stone and feel confident again. I'd tried everything before — this is the first thing that actually stuck.",
      date: "3 months ago",
    },
    {
      name: "James W.",
      text: "As a bloke in his 40s who hadn't exercised in years, I was terrified of joining. Couldn't have been more wrong. The coaches are brilliant and the other members are so welcoming. Down 18lbs in 6 weeks!",
      date: "2 months ago",
    },
    {
      name: "Helen M.",
      text: "I've been a member for over a year now and it's the best investment I've ever made in myself. The small group sessions mean you get real coaching, not just someone counting reps. 10/10.",
      date: "1 month ago",
    },
    {
      name: "Dave R.",
      text: "Never thought I'd enjoy going to the gym but Sam and the team have made it something I look forward to. The results speak for themselves — stronger, fitter, and happier than I've been in 20 years.",
      date: "4 months ago",
    },
    {
      name: "Lisa K.",
      text: "If you're on the fence, just do it. I was nervous, out of shape, and convinced I'd be the worst one there. Turns out everyone felt the same! Now I'm fitter than I was in my 20s. The community here is incredible.",
      date: "2 weeks ago",
    },
    {
      name: "Mark P.",
      text: "The nutrition guidance alone is worth the price. Combined with the training sessions and accountability, I've completely transformed my body and mindset. Can't recommend Atlas enough.",
      date: "5 months ago",
    },
  ],
  york: [
    {
      name: "Michael R.",
      text: "Joined for the fitness, stayed for the brotherhood. My mental health has improved as much as my physical health. These lads have become genuine mates. Life-changing.",
      date: "2 months ago",
    },
    {
      name: "Steve H.",
      text: "At 52, I thought my best days were behind me. Atlas proved me wrong. The team training format means you're never on your own, and the banter keeps you coming back! Lost 3 stone and counting.",
      date: "3 months ago",
    },
    {
      name: "Paul G.",
      text: "I was struggling with stress and anxiety. A mate suggested Atlas. Best thing I've ever done. The physical training is great but the mental health support and brotherhood is what makes this place special.",
      date: "1 month ago",
    },
    {
      name: "Chris B.",
      text: "No mirrors, no egos, no intimidation. Just a group of lads who want to get better. The coaches know what they're doing and the results show. Wish I'd found this place years ago.",
      date: "4 months ago",
    },
    {
      name: "Andy M.",
      text: "The WhatsApp group is brilliant — blokes checking in on each other, sharing tips, having a laugh. It's like having a support network that actually understands what you're going through.",
      date: "6 weeks ago",
    },
    {
      name: "Tom L.",
      text: "I've tried gyms before. Always quit after a month. Atlas York is different because you're part of a team. Missing a session feels like letting the lads down. 8 months in and still going strong!",
      date: "3 weeks ago",
    },
  ],
};

export function ReviewsSection({ location }: ReviewsSectionProps) {
  const data = reviews[location];

  return (
    <section id="reviews" className="py-20 md:py-28 bg-atlas-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="text-center mb-16">
          <div className="flex justify-center items-center gap-2 mb-4">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg key={i} className="w-6 h-6 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                </svg>
              ))}
            </div>
            <span className="text-atlas-gold font-bold text-xl">4.9</span>
          </div>
          <p className="text-atlas-gold font-semibold text-sm uppercase tracking-[0.2em] mb-3">
            100+ Five-Star Google Reviews
          </p>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-extrabold mb-4">
            What Our Members Say
          </h2>
          <p className="text-atlas-gray text-lg max-w-2xl mx-auto">
            Don&apos;t take our word for it. Here&apos;s what real members have to say about their Atlas experience.
          </p>
        </ScrollReveal>

        <StaggerContainer
          className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          staggerDelay={0.1}
        >
          {data.map((review, i) => (
            <StaggerItem key={i}>
              <div className="h-full p-6 bg-atlas-dark rounded-2xl border border-atlas-mid/50 hover:border-atlas-gold/30 transition-all duration-300 group">
                {/* Stars */}
                <div className="flex gap-0.5 mb-4">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-4 h-4 text-yellow-400" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                    </svg>
                  ))}
                </div>

                {/* Review text */}
                <p className="text-atlas-gray-light text-sm leading-relaxed mb-6 flex-grow">
                  &ldquo;{review.text}&rdquo;
                </p>

                {/* Author */}
                <div className="flex items-center gap-3 pt-4 border-t border-atlas-mid/50">
                  <div className="w-10 h-10 rounded-full bg-atlas-gold/20 flex items-center justify-center">
                    <span className="text-atlas-gold font-bold text-sm">
                      {review.name.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <p className="font-semibold text-sm">{review.name}</p>
                    <p className="text-xs text-atlas-gray">{review.date} · Google Review</p>
                  </div>
                  <svg className="w-5 h-5 text-atlas-gray ml-auto" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 01-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1z" />
                    <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                    <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                    <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                  </svg>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
