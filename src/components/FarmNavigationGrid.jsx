"use client";

import React, { useState } from "react";
import Link from "next/link";
import styles from "./FarmNavigationGrid.module.css";

const FARM_CARDS = [
  {
    title: "Farm Data",
    href: "/farm/farmdata",
    image: "/images/farmdata.jpg",
    fallbackImage: "/images/farm.jpg",
  },
  {
    title: "Animal Data",
    href: "/farm/animaldata",
    image: "/images/animaldata.jpg",
    fallbackImage: "/images/inventory.jpg",
  },
  {
    title: "Production Data",
    href: "/farm/productiondata",
    image: "/images/milkProduction.jpg",
    fallbackImage: "/images/budget.jpg",
  },
  {
    title: "Diseases Data",
    href: "/farm/diseasedata",
    image: "/images/diseaseconfiguration.jpg",
    fallbackImage: "/images/task.jpg",
  },
  {
    title: "Disaster Data",
    href: "/farm/disasterData",
    image: "/images/disasterData.jpg",
    fallbackImage: "/images/wild.jpg",
  },
  {
    title: "Farm Approval",
    href: "/farm/approval",
    image: "/images/approval.jpg",
    fallbackImage: "/images/task.jpg",
  },
  {
    title: "Collecting Points Configuration",
    href: "/farm/configuration/collectingPoint",
    image: "/images/collectingPoint.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
  {
    title: "Farm Configuration",
    href: "/farm/configuration/farmconfiguration",
    image: "/images/farmconfiguration.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
  {
    title: "Animal Configuration",
    href: "/farm/configuration/animalconfiguration",
    image: "/images/animalconfiguration.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
  {
    title: "Daily Products Configuration",
    href: "/farm/configuration/animalproduction",
    image: "/images/animalproduction.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
  {
    title: "AI Process",
    href: "/farm/farm/aiprocess",
    image: "/images/animaldata.jpg",
    fallbackImage: "/images/search.jpg",
  },
  {
    title: "Diseases Process",
    href: "/farm/diseasesprocess",
    image: "/images/diseasedata.jpg",
    fallbackImage: "/images/task.jpg",
  },
  {
    title: "Disaster Process",
    href: "/farm/disasterProcess",
    image: "/images/disasterProcess.jpg",
    fallbackImage: "/images/wild.jpg",
  },
  {
    title: "Vaccination Process",
    href: "/farm/cowvaccine",
    image: "/images/cowvaccine.jpg",
    fallbackImage: "/images/task.jpg",
  },
  {
    title: "Treatment Process",
    href: "/farm/treatmentprocess",
    image: "/images/treatments.jpg",
    fallbackImage: "/images/voucher.jpg",
  },
  {
    title: "Post Mortem Process",
    href: "/farm/postmortemprocess",
    image: "/images/treatments.jpg",
    fallbackImage: "/images/voucher.jpg",
  },
  {
    title: "Diseases Configuration",
    href: "/farm/configuration/diseaseConfig",
    image: "/images/diseaseConfig.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
  {
    title: "Disaster Configuration",
    href: "/farm/configuration/disasterConfiguration",
    image: "/images/disasterConfiguration.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
  {
    title: "Drugs Configuration",
    href: "/farm/configuration/animaldrugd",
    image: "/images/animaldrugd.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
  {
    title: "Collecting Companies Configuration",
    href: "/farm/configuration/milkCompanies",
    image: "/images/milkCompanies.jpg",
    fallbackImage: "/images/userconfiguration.jpg",
  },
];

function NavigationCard({ item }) {
  const [imgSrc, setImgSrc] = useState(item.image);

  const handleError = () => {
    if (item.fallbackImage && imgSrc !== item.fallbackImage) {
      setImgSrc(item.fallbackImage);
    } else if (imgSrc !== "/images/farm.jpg") {
      setImgSrc("/images/farm.jpg");
    }
  };

  return (
    <Link href={item.href} className={styles.card}>
      <div className={styles.imageBox}>
        <img
          src={imgSrc}
          alt={item.title}
          onError={handleError}
          className={styles.image}
        />
      </div>
      <div className={styles.labelBox}>
        <span className={styles.title}>{item.title}</span>
      </div>
    </Link>
  );
}

export default function FarmNavigationGrid() {
  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        {FARM_CARDS.map((card, index) => (
          <NavigationCard key={`${card.title}-${index}`} item={card} />
        ))}
      </div>
    </div>
  );
}