import React from "react";
import "./SocialMedia.scss";
import { socialMediaLinks } from "../../portfolio";

export default function SocialMedia() {
  if (!socialMediaLinks.display) {
    return null;
  }

  // Universal function to render each icon
  const renderLink = (url, className, iconClass) => {
    if (!url) return null;

    const isMail = url.startsWith("mailto:");

    return (
      <a
        href={url}
        className={className}
        {...(!isMail && { target: "_blank", rel: "noopener noreferrer" })}
      >
        <i className={iconClass}></i>
        <span></span>
      </a>
    );
  };

  return (
    <div className="social-media-div">
      {renderLink(socialMediaLinks.github, "icon-button github", "fab fa-github")}
      {renderLink(socialMediaLinks.linkedin, "icon-button linkedin", "fab fa-linkedin-in")}

      {/* FIXED EMAIL ICON — mailto added HERE */}
      

      {renderLink(socialMediaLinks.gitlab, "icon-button gitlab", "fab fa-gitlab")}
      {renderLink(socialMediaLinks.facebook, "icon-button facebook", "fab fa-facebook-f")}
      {renderLink(socialMediaLinks.instagram, "icon-button instagram", "fab fa-instagram")}
      {renderLink(socialMediaLinks.twitter, "icon-button twitter", "fab fa-twitter")}
      {renderLink(socialMediaLinks.medium, "icon-button medium", "fab fa-medium")}
      {renderLink(socialMediaLinks.stackoverflow, "icon-button stack-overflow", "fab fa-stack-overflow")}
      {renderLink(socialMediaLinks.kaggle, "icon-button kaggle", "fab fa-kaggle")}
    </div>
  );
}
