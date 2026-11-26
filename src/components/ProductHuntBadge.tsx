// Бейджи площадок запуска (соц-пруф Guardian Cloud): Product Hunt «featured» (dark) и LaunchZone (владелец 26.11).
export default function ProductHuntBadge() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-4 bg-black py-6">
      <a
        href="https://www.producthunt.com/products/guardian-cloud?embed=true&utm_source=badge-featured&utm_medium=badge&utm_campaign=badge-guardian-cloud"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Guardian Cloud on Product Hunt"
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          alt="Guardian Cloud - AI that administers & protects your cloud 24/7 | Product Hunt"
          width={250}
          height={54}
          src="https://api.producthunt.com/widgets/embed-image/v1/featured.svg?post_id=1172754&theme=dark"
        />
      </a>
      <a href="https://launchzone.co/tools/draft-192" target="_blank" rel="noopener noreferrer" aria-label="Guardian Cloud on LaunchZone">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://launchzone.co/badges/classic-dark.svg" alt="Featured on LaunchZone" width={150} height={48} />
      </a>
    </div>
  );
}
