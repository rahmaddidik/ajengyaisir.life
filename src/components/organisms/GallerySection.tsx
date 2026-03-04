"use client";

//#region import
import { useState } from "react";
import Box from "@mui/material/Box";
import Stack from "@mui/material/Stack";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Image from "next/image";
import { CloseCircle } from "iconsax-react";
import { motion } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination, EffectFade } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/effect-fade";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { SectionHeader } from "@/components/molecules/SectionHeader";
import { AnimateOnScroll } from "@/components/atoms/AnimateOnScroll";
import { PREWEDDING_IMAGES } from "@/constants/weddingData";
//#endregion

export const GallerySection = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleOpen = (index: number) => {
    setSelectedIndex(index);
  };

  const handleClose = () => {
    setSelectedIndex(null);
  };

  return (
    <Box id="gallery" sx={styles.wrapper}>
      <Stack alignItems="center" spacing={10} sx={styles.content}>
        <SectionHeader title="Our Moments" icon="gallery" />

        <Stack spacing={3} width="100%">
          <Box sx={styles.grid}>
          {PREWEDDING_IMAGES.map((src, index) => (
            <motion.div
              key={src}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: index * 0.1, ease: "easeOut" }}
              style={{ cursor: "pointer" }}
              onClick={() => handleOpen(index)}
            >
              <Box sx={styles.gridItem}>
                <Image
                  src={src}
                  alt={`Prewedding ${index + 1}`}
                  fill
                  sizes="(max-width: 600px) 50vw, 200px"
                  style={{ objectFit: "cover" }}
                />
              </Box>
            </motion.div>
          ))}
        </Box>

        <AnimateOnScroll animation="fadeUp" delay={0.3}>
        <Box sx={styles.swiperWrapper}>
          <Swiper
            modules={[Autoplay, Pagination]}
            autoplay={{ delay: 3000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            loop
            spaceBetween={0}
            slidesPerView={1}
            style={{ width: "100%", borderRadius: "12px" }}
          >
            {PREWEDDING_IMAGES.map((src, index) => (
              <SwiperSlide key={src}>
                <Box sx={styles.slideItem}>
                  <Image
                    src={src}
                    alt={`Prewedding ${index + 1}`}
                    fill
                    sizes="(max-width: 600px) 100vw, 600px"
                    style={{ objectFit: "cover" }}
                  />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        </Box>
        </AnimateOnScroll>
        </Stack>
      </Stack>

      <Dialog
        open={selectedIndex !== null}
        onClose={handleClose}
        maxWidth={false}
        slotProps={{
          paper: {
            sx: styles.dialogPaper,
          },
          backdrop: {
            sx: styles.dialogBackdrop,
          },
        }}
      >
        <IconButton onClick={handleClose} sx={styles.closeButton}>
          <CloseCircle size={32} color="#ffffff" variant="Bold" />
        </IconButton>
        {selectedIndex !== null && (
          <Swiper
            modules={[Pagination, EffectFade]}
            pagination={{ clickable: true }}
            effect="fade"
            loop
            initialSlide={selectedIndex}
            spaceBetween={0}
            slidesPerView={1}
            style={{ width: "100%", height: "100%" }}
          >
            {PREWEDDING_IMAGES.map((src, index) => (
              <SwiperSlide key={src}>
                <Box sx={styles.dialogSlide}>
                  <Image
                    src={src}
                    alt={`Prewedding ${index + 1}`}
                    fill
                    sizes="100vw"
                    style={{ objectFit: "contain" }}
                  />
                </Box>
              </SwiperSlide>
            ))}
          </Swiper>
        )}
      </Dialog>
    </Box>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    backgroundColor: "background.paper",
    padding: "48px 24px",
    width: "100%",
  },
  content: {
    flex: "1 0 0",
    minWidth: 0,
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: 0,
    width: "100%",
    borderRadius: "12px",
    overflow: "hidden",
  },
  gridItem: {
    position: "relative",
    width: "100%",
    paddingBottom: "100%",
    cursor: "pointer",
    overflow: "hidden",
    transition: "transform 0.3s ease",
    "&:hover": {
      opacity: 0.85,
    },
  },
  swiperWrapper: {
    width: "100%",
    "& .swiper-pagination-bullet": {
      backgroundColor: "#ffffff",
      opacity: 0.5,
    },
    "& .swiper-pagination-bullet-active": {
      backgroundColor: "#c09420",
      opacity: 1,
    },
  },
  slideItem: {
    position: "relative",
    width: "100%",
    paddingBottom: "75%",
    borderRadius: "12px",
    overflow: "hidden",
  },
  dialogPaper: {
    backgroundColor: "transparent",
    boxShadow: "none",
    margin: 0,
    maxWidth: "100vw",
    maxHeight: "100vh",
    width: "100vw",
    height: "100vh",
    borderRadius: 0,
  },
  dialogBackdrop: {
    backgroundColor: "rgba(0, 0, 0, 0.92)",
  },
  closeButton: {
    position: "absolute",
    top: 16,
    right: 16,
    zIndex: 10,
  },
  dialogSlide: {
    position: "relative",
    width: "100%",
    height: "100vh",
  },
});
//#endregion
