import Link from "next/link";

// Brand lockup used in both the navbar and footer.
//
// Both files are the same transparent PNG trimmed flush to the artwork; the
// dark-theme copy has the deep-navy half of the mark lifted to --logo-navy
// (#E6EDFF), because at its original #082858 it sits at 1.37:1 against the dark
// background — invisible.
//
// It's painted as a CSS background rather than an <img> so the browser fetches
// only the variant the active theme actually shows. Two <img> tags with one
// display:none still costs both downloads; the swap has to happen in CSS for
// the unused file to never be requested. role/aria-label carry the accessible
// name that alt would have.
const LABEL = "True Capital & Advisory — Fast Loan. Trusted Solution.";

export default function Brand({ logoId = "lg" }) {
  return (
    <Link href="/" className="brand" aria-label="True Capital & Advisory — Home">
      <span className="brand-logo" role="img" aria-label={LABEL} />
    </Link>
  );
}
