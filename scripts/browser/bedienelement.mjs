// Gemeinsame Sperrprüfung für die im Browser ausgeführten Messausdrücke.
// :disabled erfasst auch native Sperren über ein übergeordnetes fieldset.
function gesperrt(element) {
  return element.disabled === true || element.matches(':disabled') || element.getAttribute('aria-disabled') === 'true';
}

export const sperrpruefungQuelle = gesperrt.toString();

// Nur die native Sperre macht ein Steuerelement sicher inaktiv. aria-disabled
// teilt eine Sperre lediglich mit: Ein Verweis mit href oder ein Element mit
// tabindex bleibt damit bedienbar. Wo eine Ausnahme von einer Anforderung an
// der Inaktivität hängt, zählt deshalb allein :disabled an einer Schaltfläche
// oder einem Eingabefeld. Ein gesperrtes fieldset ist ein Gruppencontainer;
// sein eigener Text ist keine Beschriftung eines Steuerelements.
function nativGesperrt(element) {
  return element.matches('button:disabled,input:disabled,select:disabled,textarea:disabled');
}

export const nativeSperreQuelle = nativGesperrt.toString();
