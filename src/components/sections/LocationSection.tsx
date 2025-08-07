/* eslint-disable @next/next/no-img-element */
/* eslint-disable tailwindcss/no-custom-classname */
'use client';

import type { Swiper as SwiperType } from 'swiper';
import { useRef, useEffect } from 'react';
import { Navigation } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Fancybox } from '@fancyapps/ui';
import '@fancyapps/ui/dist/fancybox/fancybox.css';
import 'swiper/css';
import 'swiper/css/navigation';

export const LocationSection = () => {
  const swiperRef = useRef<SwiperType | null>(null);

  useEffect(() => {
    Fancybox.bind("[data-fancybox]", {
      // Options for video
    });

    return () => {
      Fancybox.destroy();
    };
  }, []);

  // Location slides data
  const locationSlides = [
    {
      id: 1,
      image: "/assets/images/img-example.jpg",
      title: "Masterise Group & hành trình đưa Bất động sản Việt ra quốc tế",
      episode: "tập 1"
    },
    {
      id: 2,
      image: "/assets/images/img-example.jpg",
      title: "Masterise Group & hành trình đưa Bất động sản Việt ra quốc tế",
      episode: "tập 2"
    },
    {
      id: 3,
      image: "/assets/images/img-example.jpg",
      title: "Masterise Group & hành trình đưa Bất động sản Việt ra quốc tế",
      episode: "tập 3"
    },
    {
      id: 4,
      image: "/assets/images/img-example.jpg",
      title: "Masterise Group & hành trình đưa Bất động sản Việt ra quốc tế",
      episode: "tập 4"
    },
    {
      id: 5,
      image: "/assets/images/img-example.jpg",
      title: "Masterise Group & hành trình đưa Bất động sản Việt ra quốc tế",
      episode: "tập 5"
    }
  ];

  // Podcast data
  const podcastData = [
    {
      id: 1,
      title: "Podcast 1",
      episodes: [
        {
          id: 1,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 1",
          episode: "Tập 1",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=nVOgLUHhfGA"
        },
        {
          id: 2,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 1",
          episode: "Tập 2",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        },
        {
          id: 3,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 1",
          episode: "Tập 3",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        },
        {
          id: 4,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 1",
          episode: "Tập 4",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        },
        {
          id: 5,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 1",
          episode: "Tập 5",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        },
        {
          id: 6,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 1",
          episode: "Tập 6",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=dQw4w9WgXcQ"
        }
      ]
    },
    {
      id: 2,
      title: "Podcast 2",
      episodes: [
        {
          id: 1,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 2",
          episode: "Tập 1",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw"
        },
        {
          id: 2,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 2",
          episode: "Tập 2",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw"
        },
        {
          id: 3,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 2",
          episode: "Tập 3",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw"
        },
        {
          id: 4,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 2",
          episode: "Tập 4",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw"
        },
        {
          id: 5,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 2",
          episode: "Tập 5",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw"
        },
        {
          id: 6,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 2",
          episode: "Tập 6",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://www.youtube.com/watch?v=jNQXAC9IVRw"
        }
      ]
    },
    {
      id: 3,
      title: "Podcast 3",
      episodes: [
        {
          id: 1,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 3",
          episode: "Tập 1",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://vimeo.com/76979871"
        },
        {
          id: 2,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 3",
          episode: "Tập 2",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://vimeo.com/76979871"
        },
        {
          id: 3,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 3",
          episode: "Tập 3",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://vimeo.com/76979871"
        },
        {
          id: 4,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 3",
          episode: "Tập 4",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://vimeo.com/76979871"
        },
        {
          id: 5,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 3",
          episode: "Tập 5",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://vimeo.com/76979871"
        },
        {
          id: 6,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 3",
          episode: "Tập 6",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút",
          videoUrl: "https://vimeo.com/76979871"
        }
      ]
    },
    {
      id: 4,
      title: "Podcast 4",
      episodes: [
        {
          id: 1,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 4",
          episode: "Tập 1",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 2,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 4",
          episode: "Tập 2",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 3,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 4",
          episode: "Tập 3",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 4,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 4",
          episode: "Tập 4",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 5,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 4",
          episode: "Tập 5",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 6,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 4",
          episode: "Tập 6",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        }
      ]
    },
    {
      id: 5,
      title: "Podcast 5",
      episodes: [
        {
          id: 1,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 5",
          episode: "Tập 1",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 2,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 5",
          episode: "Tập 2",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 3,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 5",
          episode: "Tập 3",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 4,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 5",
          episode: "Tập 4",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 5,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 5",
          episode: "Tập 5",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        },
        {
          id: 6,
          image: "/assets/images/img-example.jpg",
          podcastName: "Podcast 5",
          episode: "Tập 6",
          title: "Âm vang tự hào: Khi âm nhạc truyền cảm hứng kiến tạo",
          duration: "12 phút"
        }
      ]
    }
  ];

  const handleSlideChange = (swiper: any) => {
    // Get the real index (considering loop)
    const realIndex = swiper.realIndex;

    // Hide all podcast sections
    const podcastSections = document.querySelectorAll('.podcast-section');
    podcastSections.forEach((section) => {
      section.classList.add('hidden');
    });

    // Show the corresponding podcast section
    const activeSection = document.querySelector(`[data-podcast="${realIndex}"]`);
    if (activeSection) {
      activeSection.classList.remove('hidden');
    }
  };

  return (
    <section className="location-section py-16 md:py-24">
      {/* Location section content will go here */}
      <div className="container_frame">
        <div className="text-3xl md:text-5xl mb-6 md:mb-14 text-white text-center leading-[1.3] uppercase font-bold">
          KIẾN TẠO ĐẤT NƯỚC
          <br />
          TỰ HÀO VIỆT NAM
        </div>
        <div className="relative mb-8">
          <Swiper
            className="w-full location-swiper"
            slidesPerView={4}
            spaceBetween={33}
            loop={true}
            modules={[Navigation]}
            navigation={{
              nextEl: '.location-next-btn',
              prevEl: '.location-prev-btn',
            }}
            breakpoints={{
              0: {
                slidesPerView: 1,
              },
              768: {
                slidesPerView: 4,
              },
            }}
            onSlideChange={handleSlideChange}
            onSwiper={(swiper: SwiperType) => {
              swiperRef.current = swiper;
            }}
          >
            {locationSlides.map((slide) => (
              <SwiperSlide key={slide.id}>
                <div className="img_location relative aspect-[292/246]">
                  <img
                    src={slide.image}
                    alt={`${slide.title} - ${slide.episode}`}
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="txt_location w-full px-5 py-6">
                  <div className="name mb-3 text-xs text-white uppercase">
                    {slide.episode}
                  </div>
                  <div className="text-base leading-[1.3] font-medium text-white uppercase">
                    {slide.title}
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          <div className="absolute top-1/2 right-0 md:right-[-40px] z-10 -translate-y-1/2">
            <div
              className="location-next-btn flex h-16 w-16 cursor-pointer items-center justify-center border border-[rgba(135,108,71,0.2)] bg-white/10 backdrop-blur-[44px] transition-colors hover:bg-[rgba(69,95,74,0.1)]"
              tabIndex={0}
              role="button"
              aria-label="Next slide"
              onClick={() => swiperRef.current?.slideNext()}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  swiperRef.current?.slideNext();
                }
              }}
            >
              <svg
                width="21"
                height="8"
                viewBox="0 0 21 8"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M19.952 4.35355C20.1473 4.15829 20.1473 3.84171 19.952 3.64645L16.77 0.464466C16.5747 0.269204 16.2582 0.269204 16.0629 0.464466C15.8676 0.659728 15.8676 0.976311 16.0629 1.17157L18.8913 4L16.0629 6.82843C15.8676 7.02369 15.8676 7.34027 16.0629 7.53553C16.2582 7.7308 16.5747 7.7308 16.77 7.53553L19.952 4.35355ZM0.398438 4L0.398438 4.5L19.5984 4.5L19.5984 4L19.5984 3.5L0.398437 3.5L0.398438 4Z"
                  fill="white"
                  fillOpacity="0.6"
                />
              </svg>
            </div>
          </div>
        </div>

        {/* Podcast Sections - Rendered from Array */}
        {podcastData.map((podcast, index) => (
          <div 
            key={podcast.id} 
            className={`podcast-section ${index === 0 ? '' : 'hidden'}`} 
            data-podcast={index}
          >
            <div className="mb-3 text-2xl font-bold text-white">{podcast.title}</div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {podcast.episodes.map((episode) => (
                <div key={episode.id} className="flex gap-6">
                  <div className="aspect-square w-4/10">
                    <a
                      href={episode.videoUrl || "#"}
                      data-fancybox="gallery"
                      data-caption={`${episode.podcastName} - ${episode.episode}: ${episode.title}`}
                    >
                      <img
                        className="h-full w-full object-cover cursor-pointer hover:opacity-80 transition-opacity"
                        src={episode.image}
                        alt={`${episode.podcastName} - ${episode.episode}`}
                      />
                    </a>
                  </div>
                  <div>
                    <div className="mb-1 flex items-center gap-2">
                      <div className="text-xs uppercase text-white/60">
                        {episode.podcastName}
                      </div>
                      <div className="h-1 w-1 bg-[rgba(217,217,217,0.6)]"></div>
                      <div className="text-xs uppercase text-white/60">{episode.episode}</div>
                    </div>
                    <div className="mb-4 text-white">
                      {episode.title}
                    </div>
                    <div className="text-xs text-white/60">{episode.duration}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
