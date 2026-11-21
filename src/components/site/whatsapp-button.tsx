import { MessageCircle } from "lucide-react";
import { Button, type ButtonProps } from "@/components/ui/button";
import { DEFAULT_MESSAGE, whatsappLink } from "@/lib/site";

type Props = Omit<ButtonProps, "asChild"> & { message?: string; label?: string };

export function WhatsAppButton({
  message = DEFAULT_MESSAGE,
  label = "Daftar via WhatsApp",
  variant = "whatsapp",
  size = "xl",
  ...props
}: Props) {
  return (
    <Button asChild variant={variant} size={size} {...props}>
      <a href={whatsappLink(message)} target="_blank" rel="noopener noreferrer">
        <MessageCircle />
        {label}
      </a>
    </Button>
  );
}
