/**
 * Web links open in a new tab; in-page and mailto links don't
 */
export default function SmartLink({ href, ...props }) {
  const isWeb = href.startsWith("http");

  return (
    <a
      href={href}
      target={isWeb ? "_blank" : undefined}
      rel={isWeb ? "noopener noreferrer" : undefined}
      {...props}
    />
  );
}
