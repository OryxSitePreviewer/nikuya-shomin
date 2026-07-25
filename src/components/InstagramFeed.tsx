import { useState } from 'react';
import { Heart, MessageCircle, Instagram, ExternalLink, Sparkles, X } from 'lucide-react';

interface InstagramPost {
  id: string;
  username: string;
  avatar: string;
  imageUrl: string;
  caption: string;
  likes: number;
  commentsCount: number;
  timeAgo: string;
  dishType: 'Yakiniku' | 'Steamboat' | 'Wagyu' | 'Combo';
  tags: string[];
}

const INSTAGRAM_POSTS: InstagramPost[] = [
  {
    id: 'post-1',
    username: 'nikuyashomin.my',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=800&q=80',
    caption: 'Sizzling A5 Japanese Miyazaki Wagyu grilled to perfection on our smokeless table grills 🔥 All-You-Can-Eat premium halal experience!',
    likes: 342,
    commentsCount: 28,
    timeAgo: '2h ago',
    dishType: 'Wagyu',
    tags: ['#HalalYakiniku', '#MiyazakiWagyu', '#NikuyaShomin', '#KLFoodie']
  },
  {
    id: 'post-2',
    username: 'foodie_azman',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?auto=format&fit=crop&w=800&q=80',
    caption: 'Dual broth steamboat heaven! The Signature Creamy Collagen soup base is rich and deeply flavorful. Perfect for rainy evenings with family 🍲',
    likes: 512,
    commentsCount: 45,
    timeAgo: '5h ago',
    dishType: 'Steamboat',
    tags: ['#SteamboatKL', '#CollagenSoup', '#HalalFood', '#NikuyaMoments']
  },
  {
    id: 'post-3',
    username: 'sara_eats_kl',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&q=80',
    caption: 'The Ultimate Dual Experience: Yakiniku + Hotpot at the same table! Marinated Karubi and rich Spicy Tom Yum broth 🥩🔥',
    likes: 689,
    commentsCount: 52,
    timeAgo: '1d ago',
    dishType: 'Combo',
    tags: ['#DualGrillSteamboat', '#YakinikuLove', '#HalalSteamboat']
  },
  {
    id: 'post-4',
    username: 'nikuyashomin.my',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=800&q=80',
    caption: 'Freshly cut Australian Angus Short Ribs marbled to absolute perfection. Unlimited refills on all buffet tiers! ✨',
    likes: 421,
    commentsCount: 19,
    timeAgo: '2d ago',
    dishType: 'Yakiniku',
    tags: ['#AngusBeef', '#AllYouCanEat', '#HalalBuffetKL']
  },
  {
    id: 'post-5',
    username: 'eatwithfarris',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1541544741938-0af808871cc0?auto=format&fit=crop&w=800&q=80',
    caption: 'Matcha Soft Serve & Signature Tare dipping sauces bar! Endless dessert happiness after a satisfying meat feast 🍵🍦',
    likes: 295,
    commentsCount: 14,
    timeAgo: '3d ago',
    dishType: 'Combo',
    tags: ['#MatchaDessert', '#SauceBar', '#NikuyaShomin']
  },
  {
    id: 'post-6',
    username: 'foodjournal_my',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80',
    imageUrl: 'https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80',
    caption: 'Giant Tiger Prawns and fresh seafood platter simmering in our Spicy Mala soup base. 100% Halal certified ingredients! 🦐',
    likes: 610,
    commentsCount: 38,
    timeAgo: '4d ago',
    dishType: 'Steamboat',
    tags: ['#SeafoodHotpot', '#MalaSoup', '#HalalCertified']
  }
];

export function InstagramFeed() {
  const [likedPosts, setLikedPosts] = useState<Record<string, boolean>>({});
  const [likeCounts, setLikeCounts] = useState<Record<string, number>>(() =>
    INSTAGRAM_POSTS.reduce((acc, post) => ({ ...acc, [post.id]: post.likes }), {})
  );
  const [activeModalPost, setActiveModalPost] = useState<InstagramPost | null>(null);

  const toggleLike = (postId: string, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setLikedPosts((prev) => {
      const isLiked = !prev[postId];
      setLikeCounts((counts) => ({
        ...counts,
        [postId]: isLiked ? counts[postId] + 1 : counts[postId] - 1
      }));
      return { ...prev, [postId]: isLiked };
    });
  };

  return (
    <section id="community" className="py-16 lg:py-24 bg-transparent relative border-t border-zinc-900/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-gradient-to-r from-purple-900/40 via-pink-900/40 to-red-900/40 border border-pink-500/30 text-pink-300 text-xs font-medium uppercase tracking-wider">
              <Instagram className="w-3.5 h-3.5 text-pink-400" />
              <span>@nikuyashomin.my</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white font-serif">
              Community Gallery & Live Feed
            </h2>
            <p className="text-zinc-400 max-w-2xl text-base">
              Explore real dining moments tagged by our guests. Share your steamboat and yakiniku experience on Instagram with <span className="text-red-400 font-medium">#NikuyaShomin</span> to get featured!
            </p>
          </div>

          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-pink-600 via-purple-600 to-red-600 text-white font-medium hover:opacity-90 transition-all shadow-lg hover:shadow-pink-600/20 hover:scale-105 self-start md:self-auto"
          >
            <Instagram className="w-5 h-5" />
            <span>Follow Us on Instagram</span>
            <ExternalLink className="w-4 h-4 ml-1 opacity-80" />
          </a>
        </div>

        {/* Posts Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {INSTAGRAM_POSTS.map((post) => {
            const isLiked = !!likedPosts[post.id];
            const currentLikes = likeCounts[post.id];

            return (
              <div
                key={post.id}
                onClick={() => setActiveModalPost(post)}
                className="group bg-zinc-900/80 backdrop-blur-md rounded-2xl overflow-hidden border border-zinc-800/80 hover:border-pink-500/50 transition-all duration-300 hover:scale-[1.03] hover:-translate-y-1 hover:shadow-2xl hover:shadow-pink-950/30 cursor-pointer flex flex-col"
              >
                {/* Header */}
                <div className="p-4 flex items-center justify-between border-b border-zinc-800/60 bg-zinc-950/40">
                  <div className="flex items-center gap-3">
                    <img
                      src={post.avatar}
                      alt={post.username}
                      className="w-9 h-9 rounded-full object-cover ring-2 ring-pink-500/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-sm font-semibold text-zinc-200 group-hover:text-pink-300 transition-colors">
                        {post.username}
                      </h4>
                      <span className="text-xs text-zinc-500">{post.timeAgo}</span>
                    </div>
                  </div>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-zinc-800 text-zinc-300 border border-zinc-700/50">
                    {post.dishType}
                  </span>
                </div>

                {/* Post Image with Hover Overlay */}
                <div className="relative aspect-square overflow-hidden bg-zinc-950">
                  <img
                    src={post.imageUrl}
                    alt={post.caption}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Hover Overlay */}
                  <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-6 text-white font-semibold">
                    <div className="flex items-center gap-2">
                      <Heart className="w-6 h-6 fill-white text-white" />
                      <span>{currentLikes}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MessageCircle className="w-6 h-6 fill-white text-white" />
                      <span>{post.commentsCount}</span>
                    </div>
                  </div>
                </div>

                {/* Footer Content */}
                <div className="p-4 flex-1 flex flex-col justify-between space-y-3 bg-zinc-950/40">
                  <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed">
                    <span className="font-semibold text-white mr-1.5">{post.username}</span>
                    {post.caption}
                  </p>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {post.tags.map((tag) => (
                      <span key={tag} className="text-[11px] text-pink-400/90 font-medium hover:underline">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-zinc-800/40 text-xs text-zinc-400">
                    <button
                      onClick={(e) => toggleLike(post.id, e)}
                      className="flex items-center gap-1.5 text-zinc-300 hover:text-pink-400 transition-colors"
                    >
                      <Heart className={`w-4 h-4 ${isLiked ? 'fill-pink-500 text-pink-500' : 'text-zinc-400'}`} />
                      <span>{currentLikes} likes</span>
                    </button>
                    <span className="text-zinc-500">Tap to inspect</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Modal Lightbox for detailed view */}
        {activeModalPost && (
          <div
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActiveModalPost(null)}
          >
            <div
              className="bg-zinc-900 border border-zinc-800 rounded-3xl overflow-hidden max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row shadow-2xl relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setActiveModalPost(null)}
                className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full bg-zinc-950/80 text-zinc-300 hover:text-white flex items-center justify-center border border-zinc-700 transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="md:w-3/5 bg-black flex items-center justify-center max-h-[50vh] md:max-h-none">
                <img
                  src={activeModalPost.imageUrl}
                  alt={activeModalPost.caption}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>

              <div className="md:w-2/5 p-6 flex flex-col justify-between space-y-4 bg-zinc-900">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 pb-3 border-b border-zinc-800">
                    <img
                      src={activeModalPost.avatar}
                      alt={activeModalPost.username}
                      className="w-10 h-10 rounded-full object-cover ring-2 ring-pink-500/30"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h4 className="text-sm font-bold text-white">{activeModalPost.username}</h4>
                      <p className="text-xs text-zinc-400">{activeModalPost.timeAgo}</p>
                    </div>
                  </div>

                  <p className="text-sm text-zinc-200 leading-relaxed">{activeModalPost.caption}</p>

                  <div className="flex flex-wrap gap-1.5">
                    {activeModalPost.tags.map((tag) => (
                      <span key={tag} className="text-xs text-pink-400 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800 space-y-3">
                  <div className="flex items-center justify-between">
                    <button
                      onClick={() => toggleLike(activeModalPost.id)}
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-zinc-800 hover:bg-zinc-700 text-white text-sm font-medium transition-colors"
                    >
                      <Heart
                        className={`w-4 h-4 ${
                          likedPosts[activeModalPost.id] ? 'fill-pink-500 text-pink-500' : 'text-zinc-300'
                        }`}
                      />
                      <span>
                        {likedPosts[activeModalPost.id] ? 'Liked' : 'Like post'} (
                        {likeCounts[activeModalPost.id]})
                      </span>
                    </button>

                    <a
                      href="https://instagram.com"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs text-pink-400 hover:underline flex items-center gap-1"
                    >
                      <span>View on Instagram</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
