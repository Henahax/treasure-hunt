type Locale = 'de' | 'en';
type TranslationVariables = Readonly<Record<string, string | number>>;

const translations = {
	app: {
		title: {
			de: 'Schnitzeljagd',
			en: 'Treasure Hunt'
		}
	},
	nav: {
		home: {
			de: 'Startseite',
			en: 'Home'
		},
		browse: {
			de: 'Durchsuchen',
			en: 'Browse'
		},
		start: {
			de: 'Starten',
			en: 'Start'
		},
		continue: {
			de: 'Fortsetzen',
			en: 'Continue'
		},
		overview: {
			de: 'Übersicht',
			en: 'Overview'
		},
		steps: {
			de: 'Schritte',
			en: 'Steps'
		}
	},
	catalog: {
		title: {
			de: 'Schnitzeljagden entdecken',
			en: 'Browse treasure hunts'
		},
		description: {
			de: 'Wähle eine Tour und starte dein nächstes Abenteuer.',
			en: 'Choose a hunt and start your next adventure.'
		},
		hunt: {
			de: 'Schnitzeljagd',
			en: 'Treasure hunt'
		},
		open: {
			de: 'Öffnen',
			en: 'Open'
		},
		stepsCount: {
			de: '{count} Schritte',
			en: '{count} steps'
		},
		language: {
			de: 'Sprache: {language}',
			en: 'Language: {language}'
		}
	},
	hunt: {
		active: {
			de: 'Aktive Schnitzeljagd',
			en: 'Active Treasure Hunt'
		},
		start: {
			de: 'Schnitzeljagd starten',
			en: 'Start treasure hunt'
		},
		continue: {
			de: 'Schnitzeljagd fortsetzen',
			en: 'Continue treasure hunt'
		},
		replay: {
			de: 'Schnitzeljagd erneut spielen',
			en: 'Play treasure hunt again'
		},
		completionBack: {
			de: 'Zur Übersicht',
			en: 'Back to overview'
		},
		reset: {
			de: 'Zurücksetzen',
			en: 'Reset'
		},
		resetConfirm: {
			de: 'Fortschritt für „{name}“ wirklich zurücksetzen?',
			en: 'Reset progress for “{name}”?'
		},
		visibilityPublic: {
			de: 'Öffentlich',
			en: 'Public'
		},
		visibilityPrivate: {
			de: 'Privat',
			en: 'Private'
		},
		notFound: {
			de: 'Diese Schnitzeljagd wurde nicht gefunden.',
			en: 'This treasure hunt could not be found.'
		},
		back: {
			de: 'Zur Schnitzeljagd',
			en: 'Back to treasure hunt'
		}
	},
	permissions: {
		title: {
			de: 'Berechtigungen',
			en: 'Permissions'
		},
		required: {
			de: 'Benötigt',
			en: 'Required'
		},
		optional: {
			de: 'Optional',
			en: 'Optional'
		},
		location: {
			de: 'Standort',
			en: 'Location'
		},
		cameraQr: {
			de: 'Kamera für QR-Codes',
			en: 'Camera for QR codes'
		}
	},
	steps: {
		unlockedTitle: {
			de: 'Freigeschaltete Schritte',
			en: 'Unlocked steps'
		},
		completed: {
			de: 'Abgeschlossen',
			en: 'Completed'
		},
		available: {
			de: 'Offen',
			en: 'Available'
		},
		day: {
			de: 'Tag',
			en: 'day'
		},
		days: {
			de: 'Tage',
			en: 'days'
		},
		countdown: {
			de: 'Freischaltung in',
			en: 'Unlocks in'
		},
		releaseAt: {
			de: 'Freischaltung am',
			en: 'Available on'
		},
		timeUnlocked: {
			de: 'Der festgelegte Zeitpunkt ist erreicht.',
			en: 'The scheduled time has arrived.'
		},
		noneUnlocked: {
			de: 'Es sind noch keine Schritte freigeschaltet.',
			en: 'No steps are unlocked yet.'
		},
		close: {
			de: 'Schrittliste schließen',
			en: 'Close step list'
		},
		progressLoading: {
			de: 'Fortschritt wird geladen ...',
			en: 'Loading progress ...'
		},
		progressInvalid: {
			de: 'Ungültiger gespeicherter Fortschritt wurde teilweise verworfen.',
			en: 'Invalid saved progress was partially discarded.'
		},
		progressUnavailable: {
			de: 'Fortschritt kann auf diesem Gerät nicht dauerhaft gespeichert werden.',
			en: 'Progress cannot be saved persistently on this device.'
		},
		locked: {
			de: 'Dieser Schritt ist noch gesperrt. Du wirst zum nächsten offenen Schritt weitergeleitet.',
			en: 'This step is still locked. You are being redirected to the next available step.'
		},
		notFound: {
			de: 'Der Schritt wurde nicht gefunden.',
			en: 'This step could not be found.'
		},
		finish: {
			de: 'Schnitzeljagd abschließen',
			en: 'Finish treasure hunt'
		},
		next: {
			de: 'Weiter',
			en: 'Next'
		}
	},
	scanner: {
		title: {
			de: 'QR-Code scannen',
			en: 'Scan QR code'
		},
		close: {
			de: 'Scanner schließen',
			en: 'Close scanner'
		},
		cameraError: {
			de: 'Der Kamerazugriff ist fehlgeschlagen. Prüfe die Website- und Geräteberechtigungen.',
			en: 'Camera access failed. Check the site and device permissions.'
		}
	},
	form: {
		scan: {
			de: 'Scannen',
			en: 'Scan'
		},
		codeLabel: {
			de: 'Schnitzeljagd-Code',
			en: 'Treasure hunt code'
		},
		codePlaceholder: {
			de: 'Code eingeben …',
			en: 'Enter code …'
		},
		scanQr: {
			de: 'QR-Code scannen',
			en: 'Scan QR code'
		},
		passwordCode: {
			de: 'QR-Code oder Passwort',
			en: 'QR code or password'
		},
		submit: {
			de: 'Absenden',
			en: 'Submit'
		},
		verifyPassword: {
			de: 'Prüfen',
			en: 'Check'
		},
		checkLocation: {
			de: 'Standort prüfen',
			en: 'Check location'
		}
	},
	actions: {
		cancel: {
			de: 'Abbrechen',
			en: 'Cancel'
		},
		openLink: {
			de: 'Link öffnen',
			en: 'Open link'
		}
	},
	messages: {
		passwordIncorrect: {
			de: 'Das Passwort ist nicht korrekt.',
			en: 'The password is incorrect.'
		},
		locationUnsupported: {
			de: 'Die Standortbestimmung wird von diesem Browser nicht unterstützt.',
			en: 'Geolocation is not supported by this browser.'
		},
		locationChecking: {
			de: 'Standort wird geprüft ...',
			en: 'Checking location ...'
		},
		locationPermissionDenied: {
			de: 'Der Standortzugriff wurde blockiert. Prüfe die Berechtigung für diese Website in den Browser-Einstellungen und ob dein Gerät dem Browser Standortzugriff erlaubt.',
			en: 'Location access was blocked. Check this site’s permission in your browser settings and make sure your device allows the browser to use location.'
		},
		locationDistance: {
			de: 'Du bist noch etwa {distance} m vom Ziel entfernt.',
			en: 'You are still about {distance} m from the destination.'
		},
		locationFailed: {
			de: 'Dein Standort konnte nicht ermittelt werden.',
			en: 'Your location could not be determined.'
		},
		huntCodeNotFound: {
			de: 'Für diesen Code wurde keine Schnitzeljagd gefunden.',
			en: 'No treasure hunt was found for this code.'
		},
		huntCompleted: {
			de: 'Schnitzeljagd abgeschlossen!',
			en: 'Treasure hunt completed!'
		},
		huntCompletedDescription: {
			de: 'Alle Hinweise gelöst. Gut gemacht!',
			en: 'All clues solved. Well done!'
		},
		progress: {
			de: 'Fortschritt',
			en: 'Progress'
		},
		completionProgressLabel: {
			de: 'Fortschritt: 100 Prozent',
			en: 'Progress: 100 percent'
		},
		completionDone: {
			de: 'Fertig',
			en: 'Done'
		},
		stepSolved: {
			de: 'Gelöst!',
			en: 'Solved!'
		}
	},
	footer: {
		copyright: {
			de: '© {year} Henahax',
			en: '© {year} Henahax'
		}
	}
} as const;

type TranslationPaths<T> = {
	[Key in keyof T & string]: T[Key] extends Record<Locale, string>
		? Key
		: T[Key] extends object
			? `${Key}.${TranslationPaths<T[Key]>}`
			: never;
}[keyof T & string];

type TranslationKey = TranslationPaths<typeof translations>;

class Translator {
	locale = $state<Locale>('de');

	translate(key: TranslationKey, variables: TranslationVariables = {}): string {
		let entry: unknown = translations;

		for (const segment of key.split('.')) {
			if (typeof entry !== 'object' || entry === null) {
				return key;
			}

			entry = (entry as Record<string, unknown>)[segment];
		}

		if (typeof entry === 'object' && entry !== null && this.locale in entry) {
			const template = (entry as Record<Locale, string>)[this.locale];
			return template.replace(/\{(\w+)\}/g, (placeholder, name: string) => {
				const value = variables[name];
				return value === undefined ? placeholder : String(value);
			});
		}

		return key;
	}
}

export const translator = new Translator();
