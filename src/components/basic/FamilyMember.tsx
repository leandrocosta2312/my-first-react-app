import { Label } from "@radix-ui/react-label";

export default function FamilyMember(props: { name: string, lastName?: string }) {
    return <p>
        <Label>
            {props.name} <strong>{props.lastName}</strong>
        </Label>
    </p>
}
