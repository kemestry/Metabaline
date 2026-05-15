export function DisclaimerBanner({ sensitive = false }: { sensitive?: boolean }) {
  return (
    <div className="rounded-3xl border border-line bg-panelSoft/70 px-4 py-3 text-sm text-muted">
      {sensitive
        ? "Insights are educational only and not medical advice. Always consult a qualified healthcare professional for medical decisions."
        : "Metabaline provides educational wellness context, not diagnosis or treatment guidance."}
    </div>
  );
}
