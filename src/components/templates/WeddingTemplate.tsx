"use client";

//#region import
import { useState } from "react";
import Stack from "@mui/material/Stack";
import { generateSxStyle } from "@/theme/generateSxStyle";
import { HeroSection } from "@/components/organisms/HeroSection";
import { CoupleSection } from "@/components/organisms/CoupleSection";
import { CountdownSection } from "@/components/organisms/CountdownSection";
import { GallerySection } from "@/components/organisms/GallerySection";
import { LocationSection } from "@/components/organisms/LocationSection";
import { WishesSection } from "@/components/organisms/WishesSection";
import { GiftSection } from "@/components/organisms/GiftSection";
import { FooterSection } from "@/components/organisms/FooterSection";
import { BottomNavigation } from "@/components/molecules/BottomNavigation";
import { MusicControl } from "@/components/molecules/MusicControl";
import { BACKGROUND_MUSIC_URL } from "@/constants/weddingData";
//#endregion

interface IWeddingTemplateProps {
  guestName?: string;
}

export const WeddingTemplate = ({ guestName }: IWeddingTemplateProps) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleOpenInvitation = () => {
    setIsOpen(true);
  };

  return (
    <Stack alignItems="center" sx={styles.wrapper}>
      <HeroSection
        guestName={guestName}
        isOpen={isOpen}
        onOpenInvitation={handleOpenInvitation}
      />
      {isOpen && (
        <Stack id="invitation-content" width="100%">
          <CoupleSection />
          <CountdownSection />
          <GallerySection />
          <LocationSection />
          <WishesSection guestName={guestName} />
          <GiftSection />
          <FooterSection />
        </Stack>
      )}
      {isOpen && <BottomNavigation />}
      {isOpen && <MusicControl autoPlay musicUrl={BACKGROUND_MUSIC_URL} />}
    </Stack>
  );
};

//#region styles
const styles = generateSxStyle({
  wrapper: {
    width: "100%",
    maxWidth: 600,
    margin: "0 auto",
    backgroundColor: "background.default",
  },
});
//#endregion
