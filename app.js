// Safari can reject a localStorage operation when the device storage quota is
// full or the browser temporarily blocks storage access. Keep those failures
// from aborting the whole application; Firebase remains the shared source.
const warnedStorageKeys = new Set();
function warnStorageOnce(operation, key, error) {
    const warningKey = `${operation}:${key}`;
    if (warnedStorageKeys.has(warningKey)) return;
    warnedStorageKeys.add(warningKey);
    console.warn(`Local storage ${operation} skipped for ${key}:`, error);
}

function safeLocalStorageGetItem(key) {
    try {
        return window.localStorage.getItem(key);
    } catch (error) {
        warnStorageOnce('read', key, error);
        return null;
    }
}

function safeLocalStorageSetItem(key, value) {
    try {
        window.localStorage.setItem(key, value);
        return true;
    } catch (error) {
        window.SharedSync?.noteStorageFailure?.(error);
        warnStorageOnce('write', key, error);
        return false;
    }
}

function safeLocalStorageRemoveItem(key) {
    try {
        window.localStorage.removeItem(key);
        return true;
    } catch (error) {
        warnStorageOnce('remove', key, error);
        return false;
    }
}

const ROLL_INITIAL_DATA = {
    "2024-12": {
        "film": {
            "carryover": 47,
            "days": {
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "24": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 26,
            "days": {
                "16": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "25": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 8,
            "days": {
                "16": {
                    "production": 1
                }
            }
        }
    },
    "2025-1": {
        "film": {
            "carryover": 43,
            "days": {
                "7": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 21,
            "days": {
                "8": {
                    "delivery": 12
                },
                "23": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 7,
            "days": {
                "7": {
                    "production": 1
                },
                "8": {
                    "delivery": 12,
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "27": {
                    "production": 1
                }
            }
        }
    },
    "2025-10": {
        "film": {
            "carryover": 42,
            "days": {
                "1": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "6": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "22": {
                    "delivery": 12,
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "29": {
                    "production": 1
                },
                "30": {
                    "production": 1
                },
                "31": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 28,
            "days": {
                "1": {
                    "production": 1
                },
                "6": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "28": {
                    "production": 1
                },
                "30": {
                    "production": 1
                },
                "31": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 14,
            "days": {
                "1": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        }
    },
    "2025-11": {
        "film": {
            "carryover": 38,
            "days": {
                "4": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 15,
            "days": {
                "5": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 6,
            "days": {
                "4": {
                    "production": 1
                },
                "5": {
                    "delivery": 12
                },
                "7": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "21": {
                    "production": 1
                }
            }
        }
    },
    "2025-12": {
        "film": {
            "carryover": 24,
            "days": {
                "1": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "delivery": 12,
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "25": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 4,
            "days": {
                "2": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "8": {
                    "delivery": 12
                },
                "9": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "24": {
                    "production": 2
                },
                "25": {
                    "delivery": 12,
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 12,
            "days": {
                "1": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "5": {
                    "production": 1
                },
                "8": {
                    "delivery": 12,
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "23": {
                    "production": 1
                }
            }
        }
    },
    "2025-2": {
        "film": {
            "carryover": 37,
            "days": {
                "3": {
                    "production": 1
                },
                "6": {
                    "delivery": 12,
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 31,
            "days": {
                "4": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "25": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 14,
            "days": {
                "5": {
                    "delivery": 12
                },
                "6": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "27": {
                    "production": 1
                }
            }
        }
    },
    "2025-3": {
        "film": {
            "carryover": 43,
            "days": {
                "4": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "delivery": 12
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 28,
            "days": {
                "13": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 22,
            "days": {
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "24": {
                    "production": 1
                }
            }
        }
    },
    "2025-4": {
        "film": {
            "carryover": 47,
            "days": {
                "1": {
                    "production": 1
                },
                "2": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "15": {
                    "delivery": 12,
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 24,
            "days": {
                "1": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "17": {
                    "delivery": 12
                },
                "18": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 16,
            "days": {
                "2": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        }
    },
    "2025-5": {
        "film": {
            "carryover": 46,
            "days": {
                "1": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "15": {
                    "delivery": 6,
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "29": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 25,
            "days": {
                "2": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                },
                "29": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 11,
            "days": {
                "8": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "16": {
                    "delivery": 12
                },
                "21": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "23": {
                    "production": 1
                }
            }
        }
    },
    "2025-6": {
        "film": {
            "carryover": 38,
            "days": {
                "2": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "5": {
                    "production": 1
                },
                "6": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "delivery": 12
                },
                "27": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 15,
            "days": {
                "2": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "5": {
                    "production": 1
                },
                "6": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 17,
            "days": {
                "2": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "24": {
                    "delivery": 12
                },
                "30": {
                    "production": 1
                }
            }
        }
    },
    "2025-7": {
        "film": {
            "carryover": 34,
            "days": {
                "1": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "delivery": 12
                },
                "22": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "24": {
                    "delivery": 1
                },
                "28": {
                    "production": 1
                },
                "29": {
                    "production": 1
                },
                "30": {
                    "production": 1
                },
                "31": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 12,
            "days": {
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "23": {
                    "delivery": 12,
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "28": {
                    "production": 1
                },
                "29": {
                    "production": 1
                },
                "30": {
                    "production": 1
                },
                "31": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 23,
            "days": {
                "2": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                }
            }
        }
    },
    "2025-8": {
        "film": {
            "carryover": 32,
            "days": {
                "4": {
                    "production": 1
                },
                "5": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "8": {
                    "delivery": 12
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "production": 1
                },
                "28": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 10,
            "days": {
                "5": {
                    "production": 1
                },
                "7": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "27": {
                    "delivery": 12,
                    "production": 1
                },
                "28": {
                    "production": 1
                },
                "29": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 17,
            "days": {
                "1": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "19": {
                    "production": 4
                },
                "21": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "25": {
                    "production": 1
                }
            }
        }
    },
    "2025-9": {
        "film": {
            "carryover": 33,
            "days": {
                "1": {
                    "production": 1
                },
                "2": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "5": {
                    "delivery": 12,
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "delivery": 12,
                    "production": 1
                },
                "29": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 13,
            "days": {
                "2": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "5": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "24": {
                    "delivery": 12,
                    "production": 1
                },
                "25": {
                    "delivery": 15,
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 8,
            "days": {
                "1": {
                    "production": 1
                },
                "5": {
                    "delivery": 12
                },
                "8": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "29": {
                    "production": 1
                }
            }
        }
    },
    "2026-1": {
        "film": {
            "carryover": 21,
            "days": {
                "7": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "delivery": 12
                },
                "28": {
                    "production": 1
                },
                "29": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 17,
            "days": {
                "6": {
                    "production": 1
                },
                "8": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "14": {
                    "production": 1
                },
                "15": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "29": {
                    "production": 1
                },
                "30": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 16,
            "days": {
                "7": {
                    "production": 1
                },
                "21": {
                    "production": 1
                },
                "22": {
                    "production": 1
                },
                "23": {
                    "production": 1
                },
                "27": {
                    "delivery": 4
                },
                "28": {
                    "production": 1
                }
            }
        }
    },
    "2026-2": {
        "film": {
            "carryover": 20,
            "days": {
                "2": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "5": {
                    "delivery": 24,
                    "production": 1
                },
                "6": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "25": {
                    "production": 1
                },
                "26": {
                    "production": 1
                },
                "27": {
                    "production": 1
                }
            }
        },
        "plain": {
            "carryover": 5,
            "days": {
                "5": {
                    "production": 1
                },
                "6": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "13": {
                    "production": 1
                },
                "16": {
                    "production": 1
                },
                "25": {
                    "delivery": 12
                },
                "26": {
                    "delivery": 12,
                    "production": 2
                }
            }
        },
        "eog": {
            "carryover": 15,
            "days": {
                "2": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "6": {
                    "delivery": 12
                },
                "9": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "production": 1
                },
                "20": {
                    "production": 1
                },
                "24": {
                    "production": 1
                },
                "25": {
                    "production": 1
                }
            }
        }
    },
    "2026-3": {
        "film": {
            "carryover": 30,
            "days": {}
        },
        "plain": {
            "carryover": 22,
            "days": {
                "2": {
                    "production": 1
                },
                "3": {
                    "production": 1
                },
                "4": {
                    "production": 1
                },
                "5": {
                    "production": 1
                },
                "6": {
                    "production": 1
                },
                "9": {
                    "production": 1
                },
                "10": {
                    "production": 1
                },
                "11": {
                    "production": 1
                },
                "12": {
                    "production": 1
                },
                "13": {
                    "production": 1
                }
            }
        },
        "eog": {
            "carryover": 17,
            "days": {
                "16": {
                    "production": 1
                },
                "17": {
                    "production": 1
                },
                "18": {
                    "production": 1
                },
                "19": {
                    "production": 1
                }
            }
        }
    }
};

// Firebase Configuration
const firebaseConfig = {
    apiKey: "AIzaSyAz4YDGJDcJ6-e6l5N9-LKin7TbWMb68As",
    authDomain: "nippo-f7e61.firebaseapp.com",
    databaseURL: "https://nippo-f7e61-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "nippo-f7e61",
    storageBucket: "nippo-f7e61.firebasestorage.app",
    messagingSenderId: "63956754364",
    appId: "1:63956754364:web:94945733f68ef837a1d5b9",
    measurementId: "G-SR8Y5NKQTZ"
};

const APP_BUILD_ID = '20261210-release-2026121006';
const APP_BUILD_NUMBER = 2026121006;
const APP_VERSION_METADATA_PATH = 'app-version.json';
const APP_VERSION_CHECK_INTERVAL_MS = 30000;
const APP_LATEST_BUILD_LS_KEY = 'nippo_latest_app_build_number';
let appVersionIsStale = false;
let appVersionCheckInFlight = false;
let appVersionCheckTimer = null;

const FIREBASE_WRITE_METHODS = new Set([
    'set',
    'update',
    'remove',
    'setWithPriority',
    'transaction'
]);
const FIREBASE_REFERENCE_CHAIN_METHODS = new Set([
    'child',
    'orderByChild',
    'orderByKey',
    'orderByValue',
    'limitToFirst',
    'limitToLast',
    'startAt',
    'endAt',
    'equalTo'
]);

function canWriteAppData() {
    if (window.SharedSync && !SharedSync.canWrite()) return false;
    if (!appVersionIsStale) return true;
    console.warn('Blocked data write because this page is out of date.');
    return false;
}

function markSyncUpdated(target, updatedAt = Date.now()) {
    if (target && typeof target === 'object' && !Array.isArray(target)) {
        target._syncUpdatedAt = updatedAt;
    }
    return updatedAt;
}

function getBlockedFirebaseWriteError() {
    const error = new Error('This page is out of date. Reload before saving data.');
    error.code = 'app-version-stale';
    return error;
}

function guardFirebaseReference(reference) {
    if (!reference) return reference;

    return new Proxy(reference, {
        get(target, property) {
            const value = target[property];

            if (FIREBASE_WRITE_METHODS.has(property) && typeof value === 'function') {
                return (...args) => {
                    if (canWriteAppData()) return value.apply(target, args);

                    const error = getBlockedFirebaseWriteError();
                    if (property === 'transaction') {
                        const completion = args[1];
                        if (typeof completion === 'function') {
                            setTimeout(() => completion(error, false, null), 0);
                        }
                        return Promise.resolve({ committed: false, snapshot: null });
                    }

                    return Promise.resolve();
                };
            }

            if (FIREBASE_REFERENCE_CHAIN_METHODS.has(property) && typeof value === 'function') {
                return (...args) => guardFirebaseReference(value.apply(target, args));
            }

            if ((property === 'parent' || property === 'root') && value) {
                return guardFirebaseReference(value);
            }

            return typeof value === 'function' ? value.bind(target) : value;
        }
    });
}

function createGuardedFirebaseDatabase(rawDatabase) {
    if (window.SharedSync) return SharedSync.guardDatabase(rawDatabase);
    return {
        ref(path) {
            return guardFirebaseReference(rawDatabase.ref(path));
        }
    };
}

function showAppUpdateRequired() {
    if (!document.body || document.getElementById('app-update-lock')) return;

    const overlay = document.createElement('div');
    overlay.id = 'app-update-lock';
    overlay.className = 'app-update-lock';
    overlay.setAttribute('role', 'alertdialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-labelledby', 'app-update-lock-title');
    overlay.innerHTML = [
        '<div class="app-update-lock__dialog">',
        '<div class="app-update-lock__icon" aria-hidden="true">&#x21bb;</div>',
        '<h2 id="app-update-lock-title">ページを更新してください</h2>',
        '<p>新しいページが公開されました。データ保護のため、このページからの保存を停止しています。</p>',
        '<button type="button" id="app-update-lock-reload">再読み込み</button>',
        '</div>'
    ].join('');

    overlay.querySelector('#app-update-lock-reload').addEventListener('click', () => {
        if (window.SharedSync && typeof SharedSync.reloadCurrentPageFresh === 'function') {
            SharedSync.reloadCurrentPageFresh();
            return;
        }
        const url = new URL(window.location.href);
        url.searchParams.set('_app_refresh', `${APP_BUILD_NUMBER}-${Date.now()}`);
        window.location.replace(url.toString());
    });
    document.body.appendChild(overlay);
}

function markAppVersionStale() {
    if (appVersionIsStale) return;
    appVersionIsStale = true;
    if (appVersionCheckTimer) {
        clearInterval(appVersionCheckTimer);
        appVersionCheckTimer = null;
    }
    document.documentElement.classList.add('app-version-stale');
    showAppUpdateRequired();
}

function getAppVersionMetadataUrl() {
    const url = new URL(APP_VERSION_METADATA_PATH, document.baseURI || window.location.href);
    url.searchParams.set('_check', String(Date.now()));
    return url.toString();
}

async function checkAppVersion() {
    if (appVersionIsStale || appVersionCheckInFlight || typeof fetch !== 'function') return;
    if (window.location.protocol === 'file:') return;

    appVersionCheckInFlight = true;
    try {
        const response = await fetch(getAppVersionMetadataUrl(), {
            cache: 'no-store',
            headers: { 'Cache-Control': 'no-cache' }
        });
        if (!response.ok) return;

        const metadata = await response.json();
        const latestBuildNumber = Number(metadata?.buildNumber);
        const latestBuildId = typeof metadata?.buildId === 'string' ? metadata.buildId : '';
        const newerBuild = Number.isFinite(latestBuildNumber)
            ? latestBuildNumber > APP_BUILD_NUMBER
            : Boolean(latestBuildId && latestBuildId !== APP_BUILD_ID);

        if (newerBuild) markAppVersionStale();
    } catch (error) {
        // Temporary network failures must not block offline work.
        console.warn('App version check skipped:', error);
    } finally {
        appVersionCheckInFlight = false;
    }
}

function startAppVersionGuard() {
    if (window.SharedSync && typeof SharedSync.startVersionGuard === 'function') {
        SharedSync.startVersionGuard(APP_BUILD_ID);
        if (SharedSync.BUILD_ID !== APP_BUILD_ID && SharedSync.canWrite()) {
            markAppVersionStale();
        }
        return;
    }
    try {
        const knownBuildNumber = Number(safeLocalStorageGetItem(APP_LATEST_BUILD_LS_KEY));
        if (Number.isFinite(knownBuildNumber) && knownBuildNumber > APP_BUILD_NUMBER) {
            markAppVersionStale();
        } else if (!Number.isFinite(knownBuildNumber) || knownBuildNumber < APP_BUILD_NUMBER) {
            safeLocalStorageSetItem(APP_LATEST_BUILD_LS_KEY, String(APP_BUILD_NUMBER));
        }
    } catch (error) {
        console.warn('App version marker unavailable:', error);
    }

    window.addEventListener('storage', event => {
        if (event.key !== APP_LATEST_BUILD_LS_KEY) return;
        const nextBuildNumber = Number(event.newValue);
        if (Number.isFinite(nextBuildNumber) && nextBuildNumber > APP_BUILD_NUMBER) {
            markAppVersionStale();
        }
    });
    window.addEventListener('focus', checkAppVersion);
    window.addEventListener('pageshow', checkAppVersion);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'visible') checkAppVersion();
    });

    checkAppVersion();
    if (!appVersionIsStale) appVersionCheckTimer = setInterval(checkAppVersion, APP_VERSION_CHECK_INTERVAL_MS);
}

// Initialize Firebase
let database = null;
if (typeof firebase !== "undefined" && firebaseConfig.apiKey !== "YOUR_API_KEY") {
    window.SharedSync?.prepareFirebaseConnection?.(firebaseConfig);
    firebase.initializeApp(firebaseConfig);
    database = createGuardedFirebaseDatabase(firebase.database());
}
if (window.SharedSync && typeof SharedSync.startVersionGuard === 'function') SharedSync.startVersionGuard(APP_BUILD_ID);

// Environment Detection (Production vs Development)
const isProduction = true; // 常に本番データ（Web）と同期するためにtrueに変更
const SECRET_KEY = 'nippo-report-secure-key-2026';
const DB_PATH = `${SECRET_KEY}/${isProduction ? 'nippo_records' : 'nippo_records_dev'}`;
const ROLL_DB_PATH = `${SECRET_KEY}/${isProduction ? 'roll_inventory' : 'roll_inventory_dev'}`;
const NOTES_DB_PATH = `${SECRET_KEY}/${isProduction ? 'nippo_daily_notes' : 'nippo_daily_notes_dev'}`;
const PROJECT_DB_PATH = `${SECRET_KEY}/${isProduction ? 'project_management' : 'project_management_dev'}`;
const SAITAI_BOX_DB_PATH = `${SECRET_KEY}/${isProduction ? 'saitai_box_records' : 'saitai_box_records_dev'}`;
const SAITAI_BOX_KIRI_DB_PATH = `${SECRET_KEY}/${isProduction ? 'saitai_box_kiri_records' : 'saitai_box_kiri_records_dev'}`;
const SAITAI_BOX_PLAN_DB_PATH = `${SECRET_KEY}/${isProduction ? 'saitai_box_plan' : 'saitai_box_plan_dev'}`;
const LS_KEY = isProduction ? 'nippo_records' : 'nippo_records_dev';
const NOTES_LS_KEY = isProduction ? 'nippo_daily_notes' : 'nippo_daily_notes_dev';

console.log(`Running in ${isProduction ? 'PRODUCTION' : 'DEVELOPMENT'} mode. Data path: ${DB_PATH}, Roll path: ${ROLL_DB_PATH}`);

// Keep the legacy restore view available without creating or rotating browser backups.
const BROWSER_BACKUP_ENABLED = false;
const AUTO_BACKUP_PREFIX = 'nippo_auto_backup_';
const MAX_AUTO_BACKUP_DAYS = 7;
const STARTUP_BACKUP_REFRESH_MS = 45000;
const backupBootTime = Date.now();
let dailyBackupRefreshTimer = null;

function getLocalBackupSnapshot() {
    return {
        records: safeLocalStorageGetItem(LS_KEY),
        dailyNotes: safeLocalStorageGetItem(NOTES_LS_KEY),
        roll: safeLocalStorageGetItem('rollInventoryData'),
        sliver: safeLocalStorageGetItem('sliverInventoryData'),
        hanapon: safeLocalStorageGetItem('hanaponInventoryData'),
        hanaponBox: safeLocalStorageGetItem('hanaponBoxInventoryData'),
        snowsprint: safeLocalStorageGetItem('snowsprintInventoryData'),
        project: safeLocalStorageGetItem('nippo_boards_data'),
        records1f: safeLocalStorageGetItem(isProduction ? '1f_nippo_records' : '1f_nippo_records_dev'),
        kenpin1f: safeLocalStorageGetItem(isProduction ? '1f_kenpin_records' : '1f_kenpin_records_dev'),
        saidan: safeLocalStorageGetItem(isProduction ? 'saidan_records' : 'saidan_records_dev')
    };
}

function hasBackupValue(value) {
    if (typeof value !== 'string') return false;
    const trimmed = value.trim();
    if (!trimmed || trimmed === 'null' || trimmed === 'undefined') return false;

    try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) return parsed.length > 0;
        if (parsed && typeof parsed === 'object') return Object.keys(parsed).length > 0;
        return parsed !== null && parsed !== '';
    } catch (e) {
        return true;
    }
}

function hasRestorableBackupValue(value) {
    if (typeof value !== 'string') return false;
    const trimmed = value.trim();
    return !!trimmed && trimmed !== 'null' && trimmed !== 'undefined';
}

function getBackupPayloadScore(data) {
    if (!data || typeof data !== 'object') return 0;
    return Object.values(data).reduce((score, value) => {
        if (!hasBackupValue(value)) return score;
        return score + 1000 + String(value).length;
    }, 0);
}

function shouldReplaceDailyBackup(existingStr, nextData, refreshExisting = false) {
    if (!existingStr) return true;
    if (!refreshExisting) return false;

    let existingData = {};
    try {
        existingData = JSON.parse(existingStr) || {};
    } catch (e) {
        return true;
    }

    const nextScore = getBackupPayloadScore(nextData);
    const existingScore = getBackupPayloadScore(existingData);
    if (nextScore === 0) return false;
    if (nextScore > existingScore) return true;

    const stillStartingUp = Date.now() - backupBootTime < STARTUP_BACKUP_REFRESH_MS;
    return stillStartingUp && nextScore >= existingScore && JSON.stringify(nextData) !== JSON.stringify(existingData);
}

function pruneOldDailyBackups() {
    const keys = Object.keys(localStorage).filter(k => k.startsWith(AUTO_BACKUP_PREFIX));
    if (keys.length <= MAX_AUTO_BACKUP_DAYS) return;

    keys.sort();
    keys.slice(0, keys.length - MAX_AUTO_BACKUP_DAYS).forEach(k => safeLocalStorageRemoveItem(k));
}

function performDailyBackup(options = {}) {
    if (!BROWSER_BACKUP_ENABLED) return false;
    const today = new Date().toLocaleDateString('sv-SE'); // YYYY-MM-DD
    const backupKey = AUTO_BACKUP_PREFIX + today;

    try {
        const backupData = getLocalBackupSnapshot();
        const existingBackup = safeLocalStorageGetItem(backupKey);
        if (!shouldReplaceDailyBackup(existingBackup, backupData, options.refreshExisting === true)) return;

        if (!safeLocalStorageSetItem(backupKey, JSON.stringify(backupData))) return false;
        pruneOldDailyBackups();
        console.log("Daily backup of localStorage completed successfully.");
        return true;
    } catch (e) {
        console.error("Failed to create daily local backup:", e);
    }
}

function scheduleDailyBackupRefresh() {
    if (!BROWSER_BACKUP_ENABLED) return;
    if (dailyBackupRefreshTimer) clearTimeout(dailyBackupRefreshTimer);
    dailyBackupRefreshTimer = setTimeout(() => {
        dailyBackupRefreshTimer = null;
        performDailyBackup({ refreshExisting: true });

        const backupViewContainer = document.getElementById('backup-view-container');
        if (backupViewContainer?.style.display === 'block' && typeof renderBackupList === 'function') {
            renderBackupList();
        }
    }, 500);
}

scheduleDailyBackupRefresh();
// -------------------------------------------------------------------

// --- タイムマシン方式：リアルタイム履歴バックアップ（過去3回分） ---
const HISTORY_BACKUP_PREFIX = 'nippo_history_backup_';
const MAX_HISTORY_SLOTS = 3; // 最新・1つ前・2つ前

function saveHistoryBackup() {
    if (!BROWSER_BACKUP_ENABLED) return false;
    if (window.FirebaseConnectionStorage?.getStatus().storageWriteFailed) return false;
    try {
        const now = new Date();
        const timestamp = now.toLocaleDateString('sv-SE') + ' ' + now.toLocaleTimeString('sv-SE');
        
        const backupData = {
            timestamp: timestamp,
            records: safeLocalStorageGetItem(LS_KEY),
            dailyNotes: safeLocalStorageGetItem(NOTES_LS_KEY),
            roll: safeLocalStorageGetItem('rollInventoryData'),
            sliver: safeLocalStorageGetItem('sliverInventoryData'),
            hanapon: safeLocalStorageGetItem('hanaponInventoryData'),
            hanaponBox: safeLocalStorageGetItem('hanaponBoxInventoryData'),
            snowsprint: safeLocalStorageGetItem('snowsprintInventoryData'),
            project: safeLocalStorageGetItem('nippo_boards_data'),
            records1f: safeLocalStorageGetItem(isProduction ? '1f_nippo_records' : '1f_nippo_records_dev'),
            kenpin1f: safeLocalStorageGetItem(isProduction ? '1f_kenpin_records' : '1f_kenpin_records_dev'),
            saidan: safeLocalStorageGetItem(isProduction ? 'saidan_records' : 'saidan_records_dev')
        };

        // 書き込みに失敗したら後続の履歴を変更しない。
        const slot2 = safeLocalStorageGetItem(HISTORY_BACKUP_PREFIX + '2');
        if (slot2 && !safeLocalStorageSetItem(HISTORY_BACKUP_PREFIX + '3', slot2)) return false;
        const slot1 = safeLocalStorageGetItem(HISTORY_BACKUP_PREFIX + '1');
        if (slot1 && !safeLocalStorageSetItem(HISTORY_BACKUP_PREFIX + '2', slot1)) return false;
        if (!safeLocalStorageSetItem(HISTORY_BACKUP_PREFIX + '1', JSON.stringify(backupData))) return false;

        console.log("History backup saved at " + timestamp);
    } catch (e) {
        console.error("Failed to save history backup:", e);
    }
}

// デバウンス処理：連続保存を間引いて2秒後にまとめて1回だけ履歴を作る
let _historyDebounceTimer = null;
let _historyPending = false;
let _isPageUnloading = false;

function triggerHistorySave() {
    if (!BROWSER_BACKUP_ENABLED) return;
    if (_isPageUnloading) return; // ページを閉じる瞬間の自動バックアップ連鎖を防ぐ
    
    _historyPending = true;
    if (_historyDebounceTimer) clearTimeout(_historyDebounceTimer);
    _historyDebounceTimer = setTimeout(() => {
        if (_historyPending) {
            saveHistoryBackup();
            _historyPending = false;
        }
    }, 2000);
}

// ブラウザを閉じる直前に未保存の履歴を強制保存

function flushPendingHistoryBackup(markUnloading = false) {
    if (markUnloading) _isPageUnloading = true;
    if (_historyDebounceTimer) {
        clearTimeout(_historyDebounceTimer);
        _historyDebounceTimer = null;
    }
    if (_historyPending) {
        saveHistoryBackup();
        _historyPending = false;
    }
}

if (BROWSER_BACKUP_ENABLED) {
    window.addEventListener('beforeunload', () => flushPendingHistoryBackup(true));
    window.addEventListener('pagehide', () => flushPendingHistoryBackup(true));
    window.addEventListener('pageshow', () => { _isPageUnloading = false; });
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') {
            flushPendingHistoryBackup(false);
        } else {
            _isPageUnloading = false;
        }
    });
}
// -------------------------------------------------------------------


// State Management

// Keep the existing array format while merging concurrent record changes in Firebase transactions.
const DAILY_RECORD_KEY_FIELD = '_syncKey';
const DAILY_RECORD_UPDATED_AT_FIELD = '_syncUpdatedAt';
const DAILY_RECORDS_PENDING_LS_KEY = LS_KEY + '_pending_sync';
const DAILY_RECORDS_SERVER_LS_KEY = LS_KEY + '_server_snapshot';
let dailyRecordsSync = null;

function hashDailyRecordValue(value) {
    const text = String(value || '');
    let hash = 2166136261;
    for (let i = 0; i < text.length; i++) {
        hash ^= text.charCodeAt(i);
        hash = Math.imul(hash, 16777619);
    }
    return (hash >>> 0).toString(36);
}

const DAILY_START_TIME_FIELDS = ['startTime', '_startTimeMode', '_inheritedStartTime'];

function copyDailyStartTime(target, source) {
    for (const field of [...DAILY_START_TIME_FIELDS, '_startTimeSource']) {
        if (Object.prototype.hasOwnProperty.call(source, field)) target[field] = source[field];
        else delete target[field];
    }
}

function getDailyRecordUpdatedAt(record) {
    const updatedAt = Number(record?.[DAILY_RECORD_UPDATED_AT_FIELD]);
    return Number.isFinite(updatedAt) ? updatedAt : 0;
}

function hasInheritedDailyStartTime(record) {
    return record?._startTimeMode === 'previous' && record._inheritedStartTime === record.startTime;
}

function getDailyStartTimeSource(record) {
    const source = record._startTimeSource;
    if (source?.time === record.startTime && Number.isFinite(source?.updatedAt)
        && typeof source.defaultEnd === 'boolean') return source;
    return {
        time: record.startTime,
        updatedAt: getDailyRecordUpdatedAt(record),
        defaultEnd: record.endTime === '16:30'
    };
}

function getDailyRecordNaturalKey(record) {
    return record.date && record.machine ? `dm_${record.date}_${record.machine}` : '';
}

function normalizeDailyRecords(input) {
    const entries = Array.isArray(input)
        ? input.map((value, index) => [String(index), value])
        : Object.entries(input && typeof input === 'object' ? input : {});
    const sourceRecords = entries
        .filter(([, value]) => value && typeof value === 'object' && !Array.isArray(value))
        .map(([sourceKey, value]) => ({ sourceKey, value: { ...value } }));
    const naturalKeyCounts = {};

    sourceRecords.forEach(({ value }) => {
        const naturalKey = getDailyRecordNaturalKey(value);
        if (naturalKey) naturalKeyCounts[naturalKey] = (naturalKeyCounts[naturalKey] || 0) + 1;
    });

    const usedKeys = new Set();
    return sourceRecords.map(({ sourceKey, value }, index) => {
        const naturalKey = getDailyRecordNaturalKey(value);
        let syncKey = typeof value[DAILY_RECORD_KEY_FIELD] === 'string' && value[DAILY_RECORD_KEY_FIELD]
            ? value[DAILY_RECORD_KEY_FIELD]
            : '';

        if (!syncKey && naturalKey && naturalKeyCounts[naturalKey] === 1) {
            syncKey = naturalKey;
        }
        if (!syncKey && sourceKey && !/^\d+$/.test(sourceKey)) {
            syncKey = sourceKey;
        }
        if (!syncKey) {
            const stableValue = value.id !== undefined && value.id !== null
                ? 'id:' + value.id
                : JSON.stringify(value);
            syncKey = 'id_' + hashDailyRecordValue(stableValue);
        }

        if (usedKeys.has(syncKey)) {
            syncKey = syncKey + '_' + hashDailyRecordValue((value.id || '') + ':' + index);
            while (usedKeys.has(syncKey)) syncKey += '_x';
        }
        usedKeys.add(syncKey);
        value[DAILY_RECORD_KEY_FIELD] = syncKey;
        return value;
    });
}

function cloneDailyRecords(input) {
    try {
        return normalizeDailyRecords(JSON.parse(JSON.stringify(input || [])));
    } catch (e) {
        return normalizeDailyRecords(input || []);
    }
}

function dailyRecordEquals(left, right) {
    if (!left || !right) return left === right;
    const fields = new Set([...Object.keys(left), ...Object.keys(right)]);
    fields.delete('id'); // The UI id can differ between devices; _syncKey is the identity.
    fields.delete(DAILY_RECORD_UPDATED_AT_FIELD);
    for (const field of fields) {
        if (JSON.stringify(left[field]) !== JSON.stringify(right[field])) return false;
    }
    return true;
}

function mergeDailyRecordFields(base, local, remote, syncKey) {
    const merged = {};
    const fields = new Set([
        ...Object.keys(base || {}),
        ...Object.keys(local || {}),
        ...Object.keys(remote || {})
    ]);
    fields.delete(DAILY_RECORD_KEY_FIELD);
    fields.delete(DAILY_RECORD_UPDATED_AT_FIELD);

    // An inherited time must not override a concurrent explicit time edit.
    const inheritedChange = record => hasInheritedDailyStartTime(record) && record.startTime !== base?.startTime;
    const explicitChange = record => record && (record._startTimeMode === 'manual'
        || (base && !hasInheritedDailyStartTime(record) && record.startTime !== base.startTime)
        || (record.count !== base?.count && Number(record.count) > 0)
        || (record.orderCount !== base?.orderCount && Number(record.orderCount) > 0));
    const protectedStart = inheritedChange(local) && explicitChange(remote) ? remote
        : inheritedChange(remote) && explicitChange(local) ? local : null;

    fields.forEach(field => {
        const baseHas = !!base && Object.prototype.hasOwnProperty.call(base, field);
        const localHas = !!local && Object.prototype.hasOwnProperty.call(local, field);
        const remoteHas = !!remote && Object.prototype.hasOwnProperty.call(remote, field);
        const localChanged = localHas !== baseHas
            || JSON.stringify(local?.[field]) !== JSON.stringify(base?.[field]);
        const remoteChanged = remoteHas !== baseHas
            || JSON.stringify(remote?.[field]) !== JSON.stringify(base?.[field]);
        const localUpdatedAt = getDailyRecordUpdatedAt(local);
        const remoteUpdatedAt = getDailyRecordUpdatedAt(remote);
        const bothChangedDifferently = localChanged && remoteChanged
            && JSON.stringify(local?.[field]) !== JSON.stringify(remote?.[field]);
        let source;
        if (protectedStart && (DAILY_START_TIME_FIELDS.includes(field) || field === '_startTimeSource')) {
            source = protectedStart;
        } else if (field === 'id') {
            source = localHas ? local : (remoteHas ? remote : base);
        } else if (bothChangedDifferently
            && localUpdatedAt !== remoteUpdatedAt
            && (localUpdatedAt > 0 || remoteUpdatedAt > 0)) {
            source = localUpdatedAt > remoteUpdatedAt ? local : remote;
        } else {
            source = localChanged ? local : (remoteChanged ? remote : (remote || local || base));
        }

        if (source && Object.prototype.hasOwnProperty.call(source, field)) {
            merged[field] = source[field];
        }
    });

    if (protectedStart) {
        merged._startTimeMode = 'manual';
        merged._inheritedStartTime = '';
    }

    const updatedAt = Math.max(
        getDailyRecordUpdatedAt(base),
        getDailyRecordUpdatedAt(local),
        getDailyRecordUpdatedAt(remote)
    );
    if (updatedAt > 0) merged[DAILY_RECORD_UPDATED_AT_FIELD] = updatedAt;
    merged[DAILY_RECORD_KEY_FIELD] = syncKey;
    return merged;
}

function mergeDailyRecords(baseInput, localInput, remoteInput) {
    const base = new Map(cloneDailyRecords(baseInput).map(record => [record[DAILY_RECORD_KEY_FIELD], record]));
    const local = new Map(cloneDailyRecords(localInput).map(record => [record[DAILY_RECORD_KEY_FIELD], record]));
    const remote = new Map(cloneDailyRecords(remoteInput).map(record => [record[DAILY_RECORD_KEY_FIELD], record]));
    const orderedKeys = [...remote.keys(), ...local.keys(), ...base.keys()];
    const merged = new Map();

    orderedKeys.forEach(key => {
        if (merged.has(key)) return;
        const baseRecord = base.get(key);
        const localRecord = local.get(key);
        const remoteRecord = remote.get(key);

        if (!localRecord) {
            if (remoteRecord && (!baseRecord || !dailyRecordEquals(remoteRecord, baseRecord))) {
                merged.set(key, remoteRecord);
            }
            return;
        }

        if (!baseRecord) {
            merged.set(key, remoteRecord
                ? mergeDailyRecordFields(null, localRecord, remoteRecord, key)
                : localRecord);
            return;
        }

        if (dailyRecordEquals(localRecord, baseRecord)) {
            // A stale page may send an older array or old values after this
            // device has already committed a newer edit.
            if (remoteRecord && getDailyRecordUpdatedAt(remoteRecord) < getDailyRecordUpdatedAt(baseRecord)) {
                merged.set(key, localRecord);
            } else {
                merged.set(key, remoteRecord || localRecord);
            }
            return;
        }

        if (!remoteRecord) {
            merged.set(key, localRecord);
            return;
        }

        merged.set(key, mergeDailyRecordFields(baseRecord, localRecord, remoteRecord, key));
    });

    return Array.from(merged.values());
}

function rebaseDailyRecords(baseInput, localInput, remoteInput, serverBaseInput) {
    const byKey = input => new Map(cloneDailyRecords(input).map(record => [record[DAILY_RECORD_KEY_FIELD], record]));
    const base = byKey(baseInput);
    const local = byKey(localInput);
    const remote = byKey(remoteInput);
    const serverBase = serverBaseInput === undefined || serverBaseInput === baseInput ? base : byKey(serverBaseInput);
    const replaced = new Set();
    if (serverBaseInput !== undefined) {
        // A confirmed daily slot can be deleted and recreated with the same natural key.
        // Do not use a generated draft row or an acknowledgement as proof of replacement.
        for (const [key, previous] of serverBase) {
            const latest = remote.get(key);
            if (!latest || key !== getDailyRecordNaturalKey(previous) || key !== getDailyRecordNaturalKey(latest)
                || previous.id == null || latest.id == null || String(previous.id) === String(latest.id)) continue;
            replaced.add(key);
            local.delete(key);
        }
    }
    const replayBase = replaced.size ? [...base.values()].filter(row => !replaced.has(row[DAILY_RECORD_KEY_FIELD])) : baseInput;
    const replayLocal = replaced.size ? [...local.values()] : localInput;
    const rebased = normalizeDailyRecords(SharedSync.reapplyDraft(replayBase, replayLocal, remoteInput))
        .filter(record => {
            const key = record[DAILY_RECORD_KEY_FIELD];
            return !serverBase.has(key) || remote.has(key);
        });
    rebased.forEach(record => {
        const key = record[DAILY_RECORD_KEY_FIELD];
        const left = local.get(key);
        const right = remote.get(key);
        if (!left || !right) return;
        if (left._startTimeMode === 'previous' || right._startTimeMode === 'previous') {
            // Keep ordinary draft replay for other fields, but resolve the inherited time together.
            copyDailyStartTime(record, mergeDailyRecordFields(base.get(key), left, right, key));
        }
        // Keep the selected start time's priority, not the timestamp of an unrelated edit.
        const matchesStart = item => DAILY_START_TIME_FIELDS.every(field => item[field] === record[field]);
        const leftMatches = matchesStart(left);
        const rightMatches = matchesStart(right);
        const source = leftMatches !== rightMatches ? (leftMatches ? left : right)
            : left.startTime !== right.startTime ? (right.startTime === record.startTime ? right : left) : null;
        if (source && typeof record.startTime === 'string' && source.startTime === record.startTime
            && (source._startTimeSource || record._startTimeSource
                || getDailyRecordUpdatedAt(source) !== getDailyRecordUpdatedAt(record))) {
            record._startTimeSource = getDailyStartTimeSource(source);
        }
    });

    // Validate pending inherited times against the merged records, including changes to
    // earlier times on the server. Do this in date order so a stale value cannot feed the next day.
    const candidates = rebased.filter(record => {
        if (!hasInheritedDailyStartTime(record) || typeof record.date !== 'string' || !record.date) return false;
        const key = record[DAILY_RECORD_KEY_FIELD];
        const draft = local.get(key);
        return hasInheritedDailyStartTime(draft) && (!remote.has(key) || draft.startTime !== base.get(key)?.startTime);
    }).sort((left, right) => left.date.localeCompare(right.date));
    for (const record of candidates) {
        const inheritedTime = getPreviousStartTime(record.machine, record.date, rebased);
        if (record.startTime === inheritedTime) continue;
        const key = record[DAILY_RECORD_KEY_FIELD];
        const latest = remote.get(key);
        const draft = local.get(key);
        if (draft.startTime === inheritedTime) {
            copyDailyStartTime(record, draft);
        } else if (!latest) {
            setInheritedDailyStartTime(record, inheritedTime);
        } else {
            copyDailyStartTime(record, latest);
            if (dailyRecordEquals(record, latest)) {
                const updatedAt = latest[DAILY_RECORD_UPDATED_AT_FIELD];
                if (updatedAt === undefined) delete record[DAILY_RECORD_UPDATED_AT_FIELD];
                else record[DAILY_RECORD_UPDATED_AT_FIELD] = updatedAt;
            } else if (typeof latest.startTime === 'string') {
                record._startTimeSource = getDailyStartTimeSource(latest);
            }
        }
    }
    return rebased;
}

const storedRecordsState = window.SharedSync && typeof SharedSync.readLocalJson === 'function'
    ? SharedSync.readLocalJson(LS_KEY, [])
    : { value: [], valid: false, found: false };
let records = normalizeDailyRecords(storedRecordsState.value || []);
if (!storedRecordsState.valid && window.SharedSync) {
    records = normalizeDailyRecords(SharedSync.readLocalJson(DAILY_RECORDS_SERVER_LS_KEY, []).value);
}
const storedDailyNotesState = window.SharedSync && typeof SharedSync.readLocalJson === 'function'
    ? SharedSync.readLocalJson(NOTES_LS_KEY, {})
    : { value: {}, valid: false, found: false };
let dailyNotes = storedDailyNotesState.value || {};
let dailyNotesSync = null;
let rollDataSync = null;
let sliverDataSync = null;
let hanaponDataSync = null;
let hanaponBoxDataSync = null;
let snowsprintDataSync = null;
const CURRENT_DATE_LS_KEY = 'nippo_current_date';
const CURRENT_DATE_SESSION_KEY = CURRENT_DATE_LS_KEY + '_session';
const CURRENT_VIEW_LS_KEY = 'nippo_current_view';
const CURRENT_VIEW_SESSION_KEY = CURRENT_VIEW_LS_KEY + '_session';

function getStoredView() {
    let storedView = null;
    try {
        storedView = sessionStorage.getItem(CURRENT_VIEW_SESSION_KEY);
    } catch (error) {
        console.warn('Session view state unavailable:', error);
    }
    if (!storedView) {
        try {
            storedView = safeLocalStorageGetItem(CURRENT_VIEW_LS_KEY);
        } catch (error) {
            console.warn('Local view state unavailable:', error);
        }
    }
    return storedView;
}

function saveCurrentView(view) {
    try {
        sessionStorage.setItem(CURRENT_VIEW_SESSION_KEY, view);
    } catch (error) {
        console.warn('Session view state could not be saved:', error);
    }
    try {
        safeLocalStorageSetItem(CURRENT_VIEW_LS_KEY, view);
    } catch (error) {
        console.warn('Local view state could not be saved:', error);
    }
}
function isValidCurrentDateValue(value) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(value || '')) return false;
    const [year, month, day] = value.split('-').map(Number);
    const date = new Date(year, month - 1, day);
    return date.getFullYear() === year
        && date.getMonth() === month - 1
        && date.getDate() === day;
}

function getInitialCurrentDate() {
    const storedDates = [];
    try {
        storedDates.push(sessionStorage.getItem(CURRENT_DATE_SESSION_KEY));
    } catch (error) {
        console.warn('Session date state unavailable:', error);
    }
    try {
        storedDates.push(safeLocalStorageGetItem(CURRENT_DATE_LS_KEY));
    } catch (error) {
        console.warn('Local date state unavailable:', error);
    }
    return storedDates.find(isValidCurrentDateValue)
        || getTodayDateValue();
}

function getTodayDateValue() {
    const today = new Date();
    return `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;
}

function persistCurrentDate(value) {
    if (!isValidCurrentDateValue(value)) return false;
    currentDate = value;
    try {
        sessionStorage.setItem(CURRENT_DATE_SESSION_KEY, value);
    } catch (error) {
        console.warn('Session date state could not be saved:', error);
    }
    try {
        safeLocalStorageSetItem(CURRENT_DATE_LS_KEY, value);
    } catch (error) {
        console.warn('Local date state could not be saved:', error);
    }
    return true;
}
let currentDate = getInitialCurrentDate(); // YYYY-MM-DD format
let noteSaveTimeout = null;

// Roll Stock State
const ROLL_STORAGE_KEY = 'rollInventoryData';
const ROLL_TYPES = ['film', 'plain', 'eog', 'plain2'];
const ROLL_LABELS = { film: 'フィルム', plain: 'ニチエー無地', eog: 'EOG', plain2: '静幸産業無地' };
const ROLL_DAY_NAMES = ['日', '月', '火', '水', '木', '金', '土'];
const STOCK_LOW_THRESHOLD = 5;
let rollAllData = {};
let rollLastEditTime = 0;
let rollCurrentYear = new Date().getFullYear();
let rollCurrentMonth = new Date().getMonth() + 1;
let isFirstRollLoad = true;
let rollAutoSaveTimer = null;
let rollHasUnsyncedChanges = false;
let rollLifecycleSyncBound = false;

function renderDailySyncLoadingState() {
    // Keep the cached records visible while the background sync is running.
    renderActiveDailyView();
}

function renderActiveDailyView() {
    const monthContainer = document.getElementById('month-view-container');
    const dayContainer = document.getElementById('day-view-container');
    if (monthContainer?.style.display === 'block') {
        renderMonthlyRecords();
    } else if (dayContainer?.style.display === 'block') {
        renderRecords();
    }
}

// Real-time synchronization from Firebase
if (database) {
    // 1. Sync Daily Records
    if (window.SharedSync) dailyRecordsSync = SharedSync.createPathSync({
        database,
        path: DB_PATH,
        emptyValue: [],
        normalize: normalizeDailyRecords,
        merge: mergeDailyRecords,
        rebase: rebaseDailyRecords,
        serverWinsInitial: true,
        viewSelector: '#records-list',
        pendingStorageKey: DAILY_RECORDS_PENDING_LS_KEY,
        serverSnapshotStorageKey: DAILY_RECORDS_SERVER_LS_KEY,
        getLocal: () => records,
        setLocal: value => {
            records = normalizeDailyRecords(value);
            safeLocalStorageSetItem(LS_KEY, JSON.stringify(records));
            scheduleDailyBackupRefresh();
        },
        onRemote: (value, meta) => {
            ensureDayRecords(currentDate);
            if (meta.source === 'initial') {
                setTimeout(renderActiveDailyView, 0);
            } else if (!document.activeElement?.closest('#records-list')) {
                renderActiveDailyView();
            }
        }
    });

    // Shared sync for daily notes and roll inventory.
    if (window.SharedSync) dailyNotesSync = SharedSync.createPathSync({
        database,
        path: NOTES_DB_PATH,
        viewSelector: '#day-note-text',
        emptyValue: {},
        pendingStorageKey: NOTES_LS_KEY + '_pending_sync',
        mergeInitial: true,
        serverSnapshotStorageKey: NOTES_LS_KEY + '_server_snapshot',
        getLocal: () => dailyNotes,
        setLocal: value => {
            dailyNotes = value;
            safeLocalStorageSetItem(NOTES_LS_KEY, JSON.stringify(dailyNotes));
            scheduleDailyBackupRefresh();
        },
        onRemote: (value, meta) => {
            if (SharedSync.canRenderView('#day-note-text', meta)) renderDailyNotes();
        }
    });
}

const MACHINES = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J'];
// ... (PRODUCTS list remains same)
const PRODUCTS = [
    '', 'No.4', 'No.6', 'No.10', 'No.30フラット', 'No.30スイック', 'No.30タブレット',
    'Φ20×20', 'Φ15×20',
    '鼻ぽん大', '鼻ぽん小', '穴あき鼻ぽん小さめ', '穴あき鼻ぽん普通', '鼻ぽん特注',
    'コア', '楕円型タブレット', 'SH', 'MSH', 'ソフト', 'インジェクション',
    'ガーゼボール', '固巻円柱綿', 'ぼぼ小', 'ぼぼ大', 'ウォータージェット綿球',
    '美顔器 小', '美顔器 大', '歯科用綿球', '円柱状脱脂綿', '俵綿球', 'ふた',
    'コットンボール', '消臭ボール', '高圧縮', '円錐型綿', 'エアロマビーズ',
    'ツッペル極小 #6片', 'ツッペル小 #10片', 'ツッペル中 #12片', 'ツッペル大 #14片',
    '両穴コットン玉#4両', '両穴コットン玉#6両', '両穴コットン玉#7両', '両穴コットン玉#8両',
    '両穴コットン玉#10両', '両穴コットン玉#12両', '両穴コットン玉#14両', '両穴コットン玉#16両',
    '両穴コットン玉#18両', '両穴コットン玉#20両', '両穴コットン玉#22両', '両穴コットン玉#25両',
    '両穴コットン玉#30両', '両穴コットン玉#35両', '両穴コットン玉#40両',
    '片穴コットン玉#6片', '片穴コットン玉#8片', '片穴コットン玉#10片', '片穴コットン玉#12片',
    '片穴コットン玉#14片', '片穴コットン玉#16片', '片穴コットン玉#18片', '片穴コットン玉#20片',
    '片穴コットン玉#22片', '片穴コットン玉#25片', '片穴コットン玉#30片', '片穴コットン玉#35片',
    '片穴コットン玉#40片', '片穴コットン玉#10太片', '片穴コットン玉#12太片',
    '片穴コットン玉#14太片', '片穴コットン玉#16太片', '片穴コットン玉 半丸φ15',
    '片穴コットン玉 半丸φ20', '片穴コットン玉 半丸φ25',
];

// --- Custom Combobox Dropdown Logic ---
const VALID_PRODUCTS = PRODUCTS.filter(p => p !== '');

window.openComboboxMenu = function(inputEl, recordId) {
    let wrapper = inputEl.closest('.combobox-wrapper');
    if (!wrapper) return;
    let dropdown = wrapper.querySelector('.combobox-dropdown');
    if (!dropdown) return;

    renderComboboxDropdownItems(dropdown, inputEl.value, inputEl, recordId);
    dropdown.style.display = 'block';
};

window.toggleComboboxMenu = function(inputEl, recordId) {
    let wrapper = inputEl.closest('.combobox-wrapper');
    if (!wrapper) return;
    let dropdown = wrapper.querySelector('.combobox-dropdown');
    if (!dropdown) return;

    if (dropdown.style.display === 'block') {
        dropdown.style.display = 'none';
    } else {
        inputEl.focus();
        openComboboxMenu(inputEl, recordId);
    }
};

function renderComboboxDropdownItems(dropdown, filterText, inputEl, recordId) {
    let list = VALID_PRODUCTS;
    if (inputEl.getAttribute('data-typing') === 'true' && filterText) {
        const term = filterText.trim().toLowerCase();
        list = VALID_PRODUCTS.filter(p => p.toLowerCase().includes(term));
        if (list.length === 0) list = VALID_PRODUCTS;
    }

    let html = list.map(p => `
        <div class="combobox-item ${p === inputEl.value ? 'active' : ''}"
             data-product="${SharedSync.escapeHtml(p)}"
             onmousedown="selectComboboxItem(event, this.dataset.product, this, ${recordId !== undefined ? recordId : 'null'})">
            ${SharedSync.escapeHtml(p)}
        </div>
    `).join('');

    dropdown.innerHTML = html || '<div class="combobox-item" style="color:#94a3b8;">該当なし</div>';
}

window.selectComboboxItem = function(e, value, itemEl, recordId) {
    e.preventDefault();
    let wrapper = itemEl.closest('.combobox-wrapper');
    let inputEl = wrapper.querySelector('input');
    if (inputEl) {
        inputEl.value = value;
        inputEl.removeAttribute('data-typing');
        if (recordId !== undefined && recordId !== null) {
            updateRecord(recordId, 'product', value);
        }
    }
    let dropdown = wrapper.querySelector('.combobox-dropdown');
    if (dropdown) dropdown.style.display = 'none';
};

window.filterComboboxMenu = function(inputEl) {
    inputEl.setAttribute('data-typing', 'true');
    let wrapper = inputEl.closest('.combobox-wrapper');
    if (!wrapper) return;
    let dropdown = wrapper.querySelector('.combobox-dropdown');
    if (dropdown) {
        renderComboboxDropdownItems(dropdown, inputEl.value, inputEl);
        dropdown.style.display = 'block';
    }
};

window.handleComboboxBlur = function(inputEl, recordId) {
    setTimeout(() => {
        let wrapper = inputEl.closest('.combobox-wrapper');
        if (!wrapper) return;
        let dropdown = wrapper.querySelector('.combobox-dropdown');
        if (dropdown) dropdown.style.display = 'none';
        inputEl.removeAttribute('data-typing');

        if (recordId !== undefined && recordId !== null) {
            updateRecord(recordId, 'product', inputEl.value);
        }
    }, 200);
};

// DOM Elements
const recordsList = document.getElementById('records-list');
// ...
const datePicker = document.getElementById('current-date-picker');
const dayTotalEl = document.getElementById('day-total-count');
const avgDurationEl = document.getElementById('avg-duration');

// DOM Elements for View Switching
const viewDayBtn = document.getElementById('view-day-btn');
const viewMonthBtn = document.getElementById('view-month-btn');
const sidebar2FBtn = document.getElementById('sidebar-view-day');
const dayViewContainer = document.getElementById('day-view-container');
const monthViewContainer = document.getElementById('month-view-container');
const dailyStartTimePresets = document.getElementById('daily-start-time-presets');
const dailyStartTimeButtons = document.querySelectorAll('[data-daily-start-time]');
const dailyBulkTimeForm = document.getElementById('daily-bulk-time-form');
const dailyStartTimeOptions = document.getElementById('daily-start-time-options');
let dailyStartTimeMachineInputs = [];
const dailyStartTimeAllInput = document.getElementById('daily-start-time-all');
let dailyStartTimeSelectionDate = currentDate;
const stockViewContainer = document.getElementById('stock-view-container');
const viewStockBtn = document.getElementById('view-stock');
const sliverViewContainer = document.getElementById('sliver-view-container');
const viewSliverBtn = document.getElementById('view-sliver');
const hanaponViewContainer = document.getElementById('hanapon-view-container');
const viewHanaponBtn = document.getElementById('view-hanapon');
const hanaponBoxViewContainer = document.getElementById('hanapon-box-view-container');
const viewHanaponBoxBtn = document.getElementById('view-hanapon-box');
const snowsprintViewContainer = document.getElementById('snowsprint-view-container');
const viewSnowsprintBtn = document.getElementById('view-snowsprint');
const viewSaitaiBoxBtn = document.getElementById('view-saitai-box');
const saitaiBoxPages = {
    'saitai-box': { root: document.getElementById('saitai-box-view-container'), path: SAITAI_BOX_DB_PATH },
    'saitai-box-kiri': { root: document.getElementById('saitai-box-kiri-view-container'), path: SAITAI_BOX_KIRI_DB_PATH },
    'saitai-box-plan': { root: document.getElementById('saitai-box-plan-view-container'), path: SAITAI_BOX_PLAN_DB_PATH, title: '生産予定' }
};
const shiftViewContainer = document.getElementById('shift-view-container');
const viewShiftBtn = document.getElementById('view-shift');
const projectViewContainer = document.getElementById('project-view-container');
const viewProjectBtn = document.getElementById('view-project');

// Initialize
// Helpers for PC and Mobile input handling
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
}

function normalizeTime(val) {
    val = (val || '').trim();
    if (!val) return '';
    // Convert 845 or 0845 to 08:45
    if (/^\d{3,4}$/.test(val)) {
        if (val.length === 3) val = '0' + val;
        return val.substring(0, 2) + ':' + val.substring(2);
    }
    return val;
}

// Initialize
function init() {
    const isMobile = isMobileDevice();
    // 全てのデバイス（PC・スマホ）で時間入力を使いやすくするためにtextタイプとして扱い、自動整形を適用
    ['start-time', 'end-time'].forEach(id => {
        const el = document.getElementById(id);
        if (el) {
            el.type = 'text';
            el.placeholder = 'HH:mm';
            el.setAttribute('inputmode', 'numeric'); // 数字キーボードを出しやすくする
            el.setAttribute('onfocus', 'this.select()');
            el.addEventListener('blur', function() {
                this.value = normalizeTime(this.value);
            });
        }
    });


    // Initialize Flatpickr for better styling control (like weekend colors)
    if (typeof flatpickr === "function" && datePicker) {
        const datePickerInstance = flatpickr(datePicker, {
        locale: "ja",
        defaultDate: currentDate,
        disableMobile: true, // Force consistent UI on mobile
        onChange: function (selectedDates, dateStr) {
            if (!persistCurrentDate(dateStr)) return;
            ensureDayRecords(currentDate);
            renderActiveDailyView();
            renderDailyNotes();
        },
        onDayCreate: function (dObj, dStr, fp, dayElem) {
            const dateStr = dayElem.dateObj.toLocaleDateString('sv-SE');
            // Sunday = 0, Saturday = 6, plus Holidays
            if (dayElem.dateObj.getDay() === 0 || isJapaneseHoliday(dayElem.dateObj)) {
                dayElem.classList.add("weekend-sun");
            } else if (dayElem.dateObj.getDay() === 6) {
                dayElem.classList.add("weekend-sat");
            }
        }
        });
        // Keep Flatpickr's internal selected date and the saved date in sync
        // after initialization, including Safari/iPhone reloads.
        datePickerInstance.setDate(currentDate, false);
    } else if (datePicker) {
        datePicker.addEventListener("change", function () {
            if (!persistCurrentDate(datePicker.value)) return;
            ensureDayRecords(currentDate);
            renderActiveDailyView();
            renderDailyNotes();
        });
        datePicker.value = currentDate;
    }
    // ensureDayRecords is now called inside Firebase listener after sync


    // A damaged or quota-blocked optional module must not prevent the daily
    // report and the other modules from opening on the same device.
    initializeModuleSafely('ロール在庫', initRollStock);
    initializeModuleSafely('スライバー在庫', initSliver);
    initializeModuleSafely('鼻ぽん在庫', initHanapon);
    initializeModuleSafely('鼻ぽん中箱在庫', initHanaponBox);
    initializeModuleSafely('スノースプリント資材', initSnowsprint);
    initializeModuleSafely('プロジェクト進捗管理', initProjectManagement);

    // iPhone/Safari can suspend a page before a short inventory debounce finishes.
    // Flush only the pending calculation work whenever the page is about to pause.
    setupDeferredDataSyncLifecycle();

    // Check URL parameters or localStorage for view
    const urlParams = new URLSearchParams(window.location.search);
    const viewParam = urlParams.get('view') || getStoredView();
    if (viewParam && ['day', 'month', 'stock', 'sliver', 'hanapon', 'hanapon-box', 'snowsprint', ...Object.keys(saitaiBoxPages), 'shift', 'project', 'backup'].includes(viewParam)) {
        switchView(viewParam);
    } else {
        // Default to stock view if nothing is saved
        switchView('stock');
    }

    // Event Listeners
    viewDayBtn?.addEventListener('click', () => switchView('day'));
    viewMonthBtn?.addEventListener('click', () => switchView('month'));
    dailyStartTimeButtons.forEach(button => {
        button.addEventListener('click', () => setSelectedDayStartTime(button.dataset.dailyStartTime));
    });
    dailyBulkTimeForm?.addEventListener('input', updateDailyBulkTimeApply);
    dailyBulkTimeForm?.addEventListener('change', updateDailyBulkTimeApply);
    dailyBulkTimeForm?.addEventListener('submit', event => {
        event.preventDefault();
        const { startTime, endTime } = dailyBulkTimeForm.elements;
        if (!startTime.validity.valid || !endTime.validity.valid) return;
        if (setSelectedDayTimes({ startTime: startTime.value, endTime: endTime.value })) {
            dailyBulkTimeForm.reset();
            updateDailyBulkTimeApply();
        }
    });
    dailyStartTimeOptions?.addEventListener('change', event => {
        if (event.target?.matches?.('[data-daily-start-machine]')) updateDailyStartTimeControls();
    });
    dailyStartTimeAllInput?.addEventListener('change', () => {
        dailyStartTimeMachineInputs.forEach(input => {
            input.checked = !input.disabled && dailyStartTimeAllInput.checked;
        });
        updateDailyStartTimeControls();
    });
    const dailyLayoutMedia = window.matchMedia?.('(max-width: 768px)');
    if (dailyLayoutMedia?.addEventListener) {
        dailyLayoutMedia.addEventListener('change', updateDailyStartTimeLayout);
    } else {
        dailyLayoutMedia?.addListener?.(updateDailyStartTimeLayout);
    }
    
    // Header Toggle Listeners (New)
    document.getElementById('view-day-btn')?.addEventListener('click', () => switchView('day'));
    document.getElementById('view-month-btn')?.addEventListener('click', () => switchView('month'));
    viewStockBtn?.addEventListener('click', () => switchView('stock'));
    viewSliverBtn?.addEventListener('click', () => switchView('sliver'));
    viewHanaponBtn?.addEventListener('click', () => switchView('hanapon'));
    viewHanaponBoxBtn?.addEventListener('click', () => switchView('hanapon-box'));
    viewSnowsprintBtn?.addEventListener('click', () => switchView('snowsprint'));
    viewSaitaiBoxBtn?.addEventListener('click', event => {
        if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        switchView('saitai-box');
    });
    for (const { root } of Object.values(saitaiBoxPages)) {
        root?.addEventListener('click', event => {
            const target = event.target.closest('[data-saitai-page-link]')?.dataset.saitaiPageLink;
            if (!target || !Object.hasOwn(saitaiBoxPages, target) || event.button !== 0
                || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
            event.preventDefault();
            switchView(target);
            saitaiBoxPages[target].root?.focus({ preventScroll: true });
        });
    }
    viewShiftBtn?.addEventListener('click', () => switchView('shift'));

    document.getElementById('entry-form')?.addEventListener('submit', handleAddRecord);

    // Mobile Menu Setup
    setupMobileMenu();

}

function initializeModuleSafely(label, initializer) {
    try {
        initializer();
        return true;
    } catch (error) {
        console.error(`${label} の初期化をスキップしました:`, error);
        return false;
    }
}

let deferredDataSyncLifecycleBound = false;

function flushDeferredInventorySaves() {
    flushSliverPendingSave();
    flushHanaponPendingSave();
    flushSnowsprintPendingSave();
    flushHanaponBoxPendingSave();
}

function setupDeferredDataSyncLifecycle() {
    if (deferredDataSyncLifecycleBound) return;
    deferredDataSyncLifecycleBound = true;

    const flushBeforeSuspend = () => flushDeferredInventorySaves();
    window.addEventListener('pagehide', flushBeforeSuspend);
    window.addEventListener('freeze', flushBeforeSuspend);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushBeforeSuspend();
    });
    window.addEventListener('online', flushBeforeSuspend);
    window.addEventListener('pageshow', flushBeforeSuspend);
}

function setupMobileMenu() {
    const sidebar = document.getElementById('sidebar');
    const sidebarOverlay = document.getElementById('sidebar-overlay');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const sidebarCloseBtn = document.getElementById('sidebar-close-btn');

    if (!hamburgerBtn || !sidebar || !sidebarOverlay) return;

    const toggleMenu = (show) => {
        sidebar.classList.toggle('open', show);
        sidebarOverlay.classList.toggle('active', show);
        if (show) {
            sidebarOverlay.style.display = 'block';
        } else {
            setTimeout(() => {
                if (!sidebar.classList.contains('open')) {
                    sidebarOverlay.style.display = 'none';
                }
            }, 300);
        }
    };

    hamburgerBtn.addEventListener('click', () => toggleMenu(true));
    sidebarCloseBtn?.addEventListener('click', () => toggleMenu(false));
    sidebarOverlay.addEventListener('click', () => toggleMenu(false));

    // Close menu when navigation item is clicked
    const navItems = sidebar.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', () => toggleMenu(false));
    });
}

function switchView(view) {
    const boxPage = Object.hasOwn(saitaiBoxPages, view) ? saitaiBoxPages[view] : null;
    const showSaitaiBox = Boolean(boxPage);
    const boxTitle = boxPage?.title || window.SaitaiBox?.PAGES?.[view]?.title || '臍帯箱';
    for (const page of Object.values(saitaiBoxPages)) {
        if (page !== boxPage) page.controller?.flushEdit();
    }
    if (view !== 'snowsprint') closeSnowsprintComment();
    if (dailyStartTimePresets) dailyStartTimePresets.hidden = view !== 'day';
    if (view !== 'day') dailyBulkTimeForm?.reset();
    const header = document.querySelector('header');
    header?.classList.toggle('daily-start-time-header', view === 'day');
    header?.classList.toggle('saitai-box-page-header', showSaitaiBox);
    // Save current view to localStorage so it persists across reloads
    saveCurrentView(view);
    document.documentElement.removeAttribute('data-initial-view');
    
    // Keep the address bar clean; the tab-specific state restores the page on reload.
    const url = new URL(window.location.href);
    if (url.searchParams.has('view')) {
        url.searchParams.delete('view');
        window.history.replaceState({ view }, '', url);
    }
    
    // Update header title based on view
    const titleHeader = document.querySelector('.inventory-title-header');
    if (titleHeader) {
        if (view === 'day' || view === 'month') {
            titleHeader.textContent = '2階製造';
        } else if (view === 'stock') {
            titleHeader.textContent = 'ロール在庫';
        } else if (view === 'sliver') {
            titleHeader.textContent = 'スライバー在庫';
        } else if (view === 'hanapon') {
            titleHeader.textContent = '鼻ぽん在庫';
        } else if (view === 'hanapon-box') {
            titleHeader.textContent = '鼻ぽん中箱在庫';
        } else if (view === 'snowsprint') {
            titleHeader.textContent = 'スノースプリント資材';
        } else if (showSaitaiBox) {
            titleHeader.textContent = boxTitle;
        } else if (view === 'shift') {
            titleHeader.textContent = 'シフト表';
        } else if (view === 'project') {
            titleHeader.textContent = 'プロジェクト進捗管理';
        } else if (view === 'backup') {
            titleHeader.textContent = 'バックアップ・復元';
        }
    }

    // Header toggle buttons
    if (viewDayBtn) viewDayBtn.classList.toggle('active', view === 'day');
    if (viewMonthBtn) viewMonthBtn.classList.toggle('active', view === 'month');
    if (sidebar2FBtn) sidebar2FBtn.classList.toggle('active', view === 'day' || view === 'month');
    if (viewStockBtn) viewStockBtn.classList.toggle('active', view === 'stock');
    if (viewSliverBtn) viewSliverBtn.classList.toggle('active', view === 'sliver');
    if (viewHanaponBtn) viewHanaponBtn.classList.toggle('active', view === 'hanapon');
    if (viewHanaponBoxBtn) viewHanaponBoxBtn.classList.toggle('active', view === 'hanapon-box');
    if (viewSnowsprintBtn) viewSnowsprintBtn.classList.toggle('active', view === 'snowsprint');
    if (viewSaitaiBoxBtn) {
        viewSaitaiBoxBtn.classList.toggle('active', showSaitaiBox);
        if (showSaitaiBox) viewSaitaiBoxBtn.setAttribute('aria-current', view === 'saitai-box' ? 'page' : 'location');
        else viewSaitaiBoxBtn.removeAttribute('aria-current');
    }
    if (viewShiftBtn) viewShiftBtn.classList.toggle('active', view === 'shift');
    if (viewProjectBtn) viewProjectBtn.classList.toggle('active', view === 'project');

    dayViewContainer.style.display = (view === 'day') ? 'block' : 'none';
    updateDailyStartTimeLayout();
    monthViewContainer.style.display = (view === 'month') ? 'block' : 'none';
    stockViewContainer.style.display = (view === 'stock') ? 'block' : 'none';
    sliverViewContainer.style.display = (view === 'sliver') ? 'block' : 'none';
    hanaponViewContainer.style.display = (view === 'hanapon') ? 'block' : 'none';
    hanaponBoxViewContainer.style.display = (view === 'hanapon-box') ? 'block' : 'none';
    snowsprintViewContainer.style.display = (view === 'snowsprint') ? 'block' : 'none';
    for (const page of Object.values(saitaiBoxPages)) {
        if (page.root) page.root.hidden = page !== boxPage;
    }
    shiftViewContainer.style.display = (view === 'shift') ? 'block' : 'none';
    if (projectViewContainer) projectViewContainer.style.display = (view === 'project') ? 'block' : 'none';
    const backupViewContainer = document.getElementById('backup-view-container');
    if (backupViewContainer) backupViewContainer.style.display = (view === 'backup') ? 'block' : 'none';

    // バックアップ画面では main-container の制限を解除して左寄せにする
    const mainContainer = document.querySelector('.main-container');
    if (mainContainer) {
        if (view === 'backup') {
            mainContainer.style.maxWidth = 'none';
            mainContainer.style.margin = '0';
            mainContainer.style.padding = '0.5rem';
        } else {
            mainContainer.style.maxWidth = '';
            mainContainer.style.margin = '';
            mainContainer.style.padding = '';
        }
    }

    if (view === 'backup') {
        renderBackupList();
    }

    // Toggle header selectors visibility
    const stockMonthSelector = document.getElementById('monthSelectorStock');
    const sliverMonthSelector = document.getElementById('monthSelectorSliver');
    const hanaponMonthSelector = document.getElementById('monthSelectorHanapon');
    const hanaponBoxMonthSelector = document.getElementById('monthSelectorHanaponBox');
    const snowsprintMonthSelector = document.getElementById('monthSelectorSnowsprint');
    const dayDateSelector = document.getElementById('dayDateSelector');

    const prodViewToggle = document.getElementById('productionViewToggle');

    if (view === 'stock') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'flex';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    } else if (view === 'sliver') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'flex';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    } else if (view === 'hanapon') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'flex';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    } else if (view === 'hanapon-box') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'flex';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    } else if (view === 'snowsprint') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'flex';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    } else if (view === 'shift' || showSaitaiBox) {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    } else if (view === 'day') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'block';
        if (prodViewToggle) prodViewToggle.style.display = 'flex';
    } else if (view === 'month') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'block';
        if (prodViewToggle) prodViewToggle.style.display = 'flex';
    } else if (view === 'project') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    } else if (view === 'backup') {
        if (stockMonthSelector) stockMonthSelector.style.display = 'none';
        if (sliverMonthSelector) sliverMonthSelector.style.display = 'none';
        if (hanaponMonthSelector) hanaponMonthSelector.style.display = 'none';
        if (hanaponBoxMonthSelector) hanaponBoxMonthSelector.style.display = 'none';
        if (snowsprintMonthSelector) snowsprintMonthSelector.style.display = 'none';
        if (dayDateSelector) dayDateSelector.style.display = 'none';
        if (prodViewToggle) prodViewToggle.style.display = 'none';
    }

    // Header sub-toggle active states
    document.getElementById('view-day-btn')?.classList.toggle('active', view === 'day');
    if (view === 'day' || view === 'month') {
        renderActiveDailyView();
    }
    if (view === 'stock') renderRollStock();
    if (view === 'sliver') renderSliver();
    if (view === 'sliver') renderSliver();
    if (view === 'hanapon') renderHanapon();
    if (view === 'hanapon-box') renderHanaponBox();
    if (view === 'snowsprint') renderSnowsprint();
    if (boxPage?.root && !boxPage.controller) {
        initializeModuleSafely(boxTitle, () => {
            if (view === 'saitai-box-plan') {
                const productSources = Object.entries(window.SaitaiBox.PAGES).map(([page, { title }]) => ({
                    page, title, path: saitaiBoxPages[page].path
                }));
                const catalogSource = database && window.SaitaiBoxPlan.observeCatalog(database, productSources);
                boxPage.controller = window.SaitaiBoxPlan.mount(boxPage.root, { database, path: boxPage.path, catalogSource });
            } else {
                boxPage.controller = window.SaitaiBox.mount(boxPage.root, {
                    database, path: boxPage.path, page: view, isHoliday: isJapaneseHoliday
                });
            }
        });
    }
    if (view === 'shift' && typeof shiftRenderMembers === 'function') shiftRenderMembers();
}

function renderMonthlyRecords() {
    const currentMonth = currentDate.substring(0, 7); // YYYY-MM
    const monthRecords = records.filter(r => r.date.startsWith(currentMonth));

    // Monthly Summary By Product
    const productTotals = Object.create(null);
    const dailyData = {};
    let totalMonthCount = 0;

    monthRecords.forEach(r => {
        if (r.count > 0 || r.product !== '') {
            const p = r.product.trim() || '(未入力)';
            productTotals[p] = (productTotals[p] || 0) + r.count;
            totalMonthCount += r.count;

            if (!dailyData[r.date]) {
                dailyData[r.date] = { total: 0, no6: 0, hanaponS: 0, machines: new Set() };
            }
            dailyData[r.date].total += r.count;
            if (p === 'No.6') dailyData[r.date].no6 += r.count;
            if (p === '鼻ぽん小') dailyData[r.date].hanaponS += r.count;
            if (r.count > 0) dailyData[r.date].machines.add(r.machine);
        }
    });

    // Render Product Totals
    const productListEl = document.getElementById('monthly-product-totals');
    productListEl.innerHTML = Object.entries(productTotals).sort((a, b) => b[1] - a[1]).map(([name, count]) => `
        <div style="display: flex; justify-content: space-between; padding: 0.5rem 0; border-bottom: 1px solid var(--border);">
            <span style="font-weight: 600;">${SharedSync.escapeHtml(name)}</span>
            <span style="font-weight: 800; color: var(--primary);">${count.toLocaleString()}</span>
        </div>
    `).join('') || '<p style="color:var(--text-muted)">データがありません</p>';

    // Render Full Detailed Monthly List
    const fullDetailedListEl = document.getElementById('monthly-full-detailed-list');
    const sortedRecords = monthRecords
        .filter(r => dailyData[r.date]?.machines.size > 0 && (r.count > 0 || r.product !== ''))
        .sort((a, b) => b.date.localeCompare(a.date) || a.machine.localeCompare(b.machine));

    let html = '';
    let lastDate = '';

    sortedRecords.forEach(r => {
        // Add date divider if date changes
        if (r.date !== lastDate) {
            html += `
                <tr class="date-group-divider">
                    <td colspan="6" style="padding: 1rem;">
                        ${r.date.split('-')[0]}年 ${r.date.split('-')[1]}月 ${r.date.split('-')[2]}日
                    </td>
                </tr>
            `;
            lastDate = r.date;
        }

        html += `
            <tr>
                <td style="color: var(--text-muted); font-size: 0.85rem;">${r.date.split('-')[1]}/${r.date.split('-')[2]}</td>
                <td class="machine-cell"><span class="machine-badge">${SharedSync.escapeHtml(r.machine)}</span></td>
                <td class="product-cell" style="font-weight: 600;">${SharedSync.escapeHtml(r.product || '-')}</td>
                <td class="time-cell">${SharedSync.escapeHtml(r.startTime)}</td>
                <td class="time-cell">${SharedSync.escapeHtml(r.endTime)}</td>
                <td style="text-align: right; font-weight: 700; color: var(--primary);">
                    ${r.count.toLocaleString()}
                </td>
            </tr>
        `;
    });

    fullDetailedListEl.innerHTML = html || '<tr><td colspan="6" style="text-align:center; padding: 2rem;">記録がありません</td></tr>';
}

// Handle Quick Entry
function handleAddRecord(e) {
    e.preventDefault();
    if (!canWriteAppData()) return;

    const startTimeInput = document.getElementById('start-time');
    const endTimeInput = document.getElementById('end-time');

    startTimeInput.value = normalizeTime(startTimeInput.value);
    endTimeInput.value = normalizeTime(endTimeInput.value);


    const updatedAt = Date.now();
    const record = {
        id: updatedAt + Math.random(),
        date: currentDate,
        machine: document.getElementById('machine').value,
        product: document.getElementById('product').value,
        startTime: startTimeInput.value,
        _startTimeMode: 'manual',
        _inheritedStartTime: '',
        endTime: endTimeInput.value,
        count: parseInt(document.getElementById('count').value || 0),
        orderCount: 0,
        [DAILY_RECORD_UPDATED_AT_FIELD]: updatedAt
    };

    records.push(record);
    if (isValidDailyStartTime(record.startTime)) {
        refreshInheritedDailyStartTimes({ afterDate: record.date, machines: new Set([record.machine]), updatedAt });
    }
    saveRecords();
    renderRecords();

    // Partially reset form
    document.getElementById('product').value = '';
    document.getElementById('count').value = '';
}

// Daily Notes Data Logic
function renderDailyNotes() {
    const textarea = document.getElementById('day-note-text');
    if (textarea) {
        textarea.value = dailyNotes[currentDate] || "";
    }
}

function syncDailyNotesNow() {
    noteSaveTimeout = null;
    if (dailyNotesSync) dailyNotesSync.save(dailyNotes);
    const saveStatus = document.getElementById('saveStatusNotes');
    if (saveStatus) {
        saveStatus.textContent = "\u4fdd\u5b58\u3057\u307e\u3057\u305f";
        setTimeout(() => saveStatus.textContent = "", 3000);
    }
}

// Global function to be called on textarea input
window.saveDailyNotes = function() {
    if (!canWriteAppData()) return;
    const textarea = document.getElementById('day-note-text');
    if (!textarea) return;
    
    const text = textarea.value.trim();
    // Keep an explicit empty string. Deleting the key is indistinguishable
    // from an old page that never received the field, which can resurrect an
    // earlier note during a three-way merge.
    dailyNotes[currentDate] = text;
    
    // Save to local storage immediately
    safeLocalStorageSetItem(NOTES_LS_KEY, JSON.stringify(dailyNotes));
                scheduleDailyBackupRefresh();
    triggerHistorySave();
    
    // SharedSync stores the pending change first, so an immediate save also
    // survives Safari suspending the page before the user leaves the field.
    clearTimeout(noteSaveTimeout);
    syncDailyNotesNow();
}

// Japanese Holiday Calculation
function isJapaneseHoliday(dateStr) {
    if (!dateStr) return false;
    const date = new Date(dateStr);
    if (isNaN(date.getTime())) return false;

    const y = date.getFullYear();
    const m = date.getMonth() + 1;
    const d = date.getDate();
    const w = date.getDay(); // 0:Sun, 1:Mon...

    // 1. Fixed Holidays
    if (isFixedHoliday(y, m, d)) return true;

    // 2. Happy Monday Holidays
    const nthMonday = Math.floor((d - 1) / 7) + 1;
    if (w === 1) {
        if (m === 1 && nthMonday === 2) return true; // 成人の日 (2nd Mon)
        if (m === 7 && nthMonday === 3) return true; // 海の日 (3rd Mon)
        if (m === 9 && nthMonday === 3) return true; // 敬老の日 (3rd Mon)
        if (m === 10 && nthMonday === 2) return true; // スポーツの日 (2nd Mon)
    }

    // 3. Substitute Holidays (振替休日)
    // Simplified check: If Monday, and yesterday (Sunday) was a fixed holiday
    if (w === 1) {
        const yesterday = new Date(y, m - 1, d - 1);
        if (isFixedHoliday(yesterday.getFullYear(), yesterday.getMonth() + 1, yesterday.getDate())) return true;

        // Special case for GW: if 5/3-5/5 were Sunday or already compensated...
        // For simplicity, checking if 5/6 is Monday and any of 5/3, 5/4, 5/5 was Sunday
        if (m === 5 && d === 6) {
            const d3 = new Date(y, 4, 3).getDay();
            const d4 = new Date(y, 4, 4).getDay();
            const d5 = new Date(y, 4, 5).getDay();
            if (d3 === 0 || d4 === 0 || d5 === 0) return true;
        }
    }

    // 4. National Holidays (国民の休日 - Bridge holidays)
    // Sandwiched between two holidays.
    const pStr = `${y}-${String(m).padStart(2, '0')}-${String(d - 1).padStart(2, '0')}`;
    const nStr = `${y}-${String(m).padStart(2, '0')}-${String(d + 1).padStart(2, '0')}`;
    // Use isFixedHoliday for simplified bridge check
    if (isFixedHoliday(y, m, d - 1) && isFixedHoliday(y, m, d + 1)) return true;

    return false;
}

// Fixed Holidays (and Equinoxes)
function isFixedHoliday(y, m, d) {
    if (m === 1 && d === 1) return true; // 元日
    if (m === 2 && d === 11) return true; // 建国記念の日
    if (m === 2 && d === 23) return true; // 天皇誕生日
    if (m === 4 && d === 29) return true; // 昭和の日
    if (m === 5 && d === 3) return true; // 憲法記念日
    if (m === 5 && d === 4) return true; // みどりの日
    if (m === 5 && d === 5) return true; // こどもの日
    if (m === 8 && d === 11) return true; // 山の日
    if (m === 11 && d === 3) return true; // 文化の日
    if (m === 11 && d === 23) return true; // 勤労感謝の日

    // Equinoxes
    let vernal = Math.floor(20.8431 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
    if (m === 3 && d === vernal) return true;
    let autumnal = Math.floor(23.2488 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
    if (m === 9 && d === autumnal) return true;

    return false;
}

function getPreviousStartTime(machine, date, sourceRecords = records) {
    let previousRecord = null;
    let fallbackRecord = null;
    let startTime = '08:45';
    sourceRecords.forEach(record => {
        if (record.machine !== machine || typeof record.date !== 'string' || !record.date || record.date >= date
            || typeof record.startTime !== 'string') return;
        const time = normalizeTime(record.startTime);
        if (!isValidDailyStartTime(time)) return;
        const source = getDailyStartTimeSource(record);
        if (!fallbackRecord || record.date > fallbackRecord.date
            || (record.date === fallbackRecord.date && source.updatedAt > getDailyStartTimeSource(fallbackRecord).updatedAt)) {
            fallbackRecord = record;
        }
        const noCounts = !(Number(record.count) || Number(record.orderCount));
        const legacyDefault = !record._startTimeMode && time === '08:45'
            && source.defaultEnd && !String(record.notes || '').trim();
        if (noCounts && (hasInheritedDailyStartTime(record) || legacyDefault)) return;
        if (!previousRecord || record.date > previousRecord.date
            || (record.date === previousRecord.date && source.updatedAt > getDailyStartTimeSource(previousRecord).updatedAt)) {
            previousRecord = record;
            startTime = time.padStart(5, '0');
        }
    });
    return !previousRecord && fallbackRecord
        ? normalizeTime(fallbackRecord.startTime).padStart(5, '0') : startTime;
}

function markDailyStartTimeManual(record) {
    record._startTimeMode = 'manual';
    record._inheritedStartTime = '';
    delete record._startTimeSource;
}

function isValidDailyStartTime(time) {
    return /^(?:[01]?\d|2[0-3]):[0-5]\d$/.test(time);
}

function preserveDailyStartTimeSource(record) {
    // An edit to another field must not change the priority of the existing start time.
    if (typeof record.startTime === 'string') record._startTimeSource = getDailyStartTimeSource(record);
}

function setInheritedDailyStartTime(record, time) {
    record.startTime = time;
    record._startTimeMode = 'previous';
    record._inheritedStartTime = time;
    delete record._startTimeSource;
}

function refreshInheritedDailyStartTimes({ date, afterDate, machines, updatedAt = Date.now() }) {
    const today = new Date().toLocaleDateString('sv-SE');
    const targets = records.filter(record => typeof record.date === 'string' && record.date >= today
        && (!date || record.date === date) && (!afterDate || record.date > afterDate)
        && (!machines || machines.has(record.machine)))
        .sort((left, right) => left.date.localeCompare(right.date));
    let changed = false;
    targets.forEach(record => {
        if (record._startTimeMode === 'manual') return;
        if (record._startTimeMode === 'previous' && record.startTime !== record._inheritedStartTime) return;
        const time = getPreviousStartTime(record.machine, record.date);
        if (record.startTime === time) return;
        setInheritedDailyStartTime(record, time);
        record[DAILY_RECORD_UPDATED_AT_FIELD] = updatedAt;
        changed = true;
    });
    return changed;
}

// Ensure machines A-J exist for a specific date
function ensureDayRecords(date) {
    if (!canWriteAppData()) return;
    if (database && (!dailyRecordsSync || !dailyRecordsSync.isReady())) return;

    // Weekday holidays can have production records; only weekends skip defaults.
    const dayOfWeek = new Date(date).getDay();
    if (dayOfWeek === 0 || dayOfWeek === 6) return;

    const existingMachines = records.filter(r => r.date === date).map(r => r.machine);
    let updated = false;

    // Find previous records sorted by date descending
    const previousRecords = records.filter(r => r.date < date).sort((a, b) => b.date.localeCompare(a.date));

    MACHINES.forEach(m => {
        if (!existingMachines.includes(m)) {
            // Find the last record for this machine that had a product name set
            const lastRecordWithProduct = previousRecords.find(r => r.machine === m && r.product !== '');
            const lastProduct = lastRecordWithProduct ? lastRecordWithProduct.product : '';
            const startTime = getPreviousStartTime(m, date);

            records.push({
                id: Date.now() + Math.random(),
                date: date,
                machine: m,
                product: lastProduct,
                startTime,
                _startTimeMode: 'previous',
                _inheritedStartTime: startTime,
                endTime: '16:30',
                count: 0,
                orderCount: 0,
                [DAILY_RECORD_UPDATED_AT_FIELD]: Date.now()
            });
            updated = true;
        }
    });

    if (refreshInheritedDailyStartTimes({ date })) updated = true;
    if (updated) saveRecords(false); // 自動追加時は履歴を作動させない
}

function updateDailyStartTimeLayout() {
    const targets = document.getElementById('daily-start-time-targets');
    const dateSelector = document.getElementById('dayDateSelector');
    if (!targets || !dateSelector) return;

    const isDayView = dayViewContainer.style.display === 'block';
    targets.hidden = !isDayView;
    const mobile = window.matchMedia?.('(max-width: 768px)')?.matches === true;
    if (isDayView && dailyBulkTimeForm && dailyStartTimePresets) {
        if (mobile && dailyStartTimePresets.lastElementChild !== dailyBulkTimeForm) {
            dailyStartTimePresets.append(dailyBulkTimeForm);
        } else if (!mobile && dailyStartTimePresets.firstElementChild !== dailyBulkTimeForm) {
            dailyStartTimePresets.prepend(dailyBulkTimeForm);
        }
    }
    const parent = mobile && isDayView ? dateSelector.parentElement : dayViewContainer;
    if (parent && targets.parentElement !== parent) {
        parent.insertBefore(targets, mobile && isDayView ? dateSelector : parent.firstChild);
    }
}

function updateDailyStartTimeControls() {
    if (dailyStartTimeSelectionDate !== currentDate) {
        dailyStartTimeMachineInputs.forEach(input => { input.checked = false; });
        dailyStartTimeSelectionDate = currentDate;
        dailyBulkTimeForm?.reset();
    }

    const ready = !database || (dailyRecordsSync && dailyRecordsSync.isReady());
    const availableMachines = new Set(records
        .filter(record => record.date === currentDate && typeof record.machine === 'string' && record.machine.trim())
        .map(record => record.machine));
    const additionalMachines = [...availableMachines].filter(machine => !MACHINES.includes(machine))
        .sort((left, right) => left.localeCompare(right, undefined, { numeric: true }));
    const machineNames = [...MACHINES, ...additionalMachines];

    if (dailyStartTimeOptions && (machineNames.length !== dailyStartTimeMachineInputs.length
        || machineNames.some((machine, index) => dailyStartTimeMachineInputs[index].value !== machine))) {
        const selectedMachines = new Set(dailyStartTimeMachineInputs.filter(input => input.checked).map(input => input.value));
        const nextInputs = [];
        const labels = machineNames.map(machine => {
            const label = document.createElement('label');
            label.className = 'daily-start-time-choice';
            const input = document.createElement('input');
            input.type = 'checkbox';
            input.dataset.dailyStartMachine = '';
            input.value = machine;
            input.checked = selectedMachines.has(machine);
            const name = document.createElement('span');
            name.textContent = machine;
            label.appendChild(input);
            label.appendChild(name);
            nextInputs.push(input);
            return label;
        });
        dailyStartTimeOptions.replaceChildren(...labels);
        dailyStartTimeMachineInputs = nextInputs;
    }

    dailyStartTimeMachineInputs.forEach(input => {
        input.disabled = !ready || !availableMachines.has(input.value);
        if (input.disabled) input.checked = false;
    });
    const availableInputs = [...dailyStartTimeMachineInputs].filter(input => !input.disabled);
    const selectedCount = availableInputs.filter(input => input.checked).length;
    if (dailyStartTimeAllInput) {
        dailyStartTimeAllInput.disabled = availableInputs.length === 0;
        dailyStartTimeAllInput.checked = selectedCount > 0 && selectedCount === availableInputs.length;
        dailyStartTimeAllInput.indeterminate = selectedCount > 0 && selectedCount < availableInputs.length;
    }
    dailyStartTimeButtons.forEach(button => { button.disabled = selectedCount === 0; });
    updateDailyBulkTimeApply();
}

function updateDailyBulkTimeApply() {
    if (!dailyBulkTimeForm) return;
    const { startTime, endTime, apply } = dailyBulkTimeForm.elements;
    apply.disabled = !(startTime.value || endTime.value) || !startTime.validity.valid || !endTime.validity.valid
        || !dailyStartTimeMachineInputs.some(input => input.checked && !input.disabled) || !canWriteAppData();
}

function setSelectedDayStartTime(time) {
    if (time !== '07:00' && time !== '08:30') return false;
    return setSelectedDayTimes({ startTime: time });
}

function setSelectedDayTimes({ startTime = '', endTime = '' }) {
    const validTime = /^(?:[01]\d|2[0-3]):[0-5]\d$/;
    if ((!startTime && !endTime) || [startTime, endTime].some(time => time !== '' && !validTime.test(time))) return false;
    if (dayViewContainer.style.display !== 'block' || !canWriteAppData()) return false;
    if (database && (!dailyRecordsSync || !dailyRecordsSync.isReady())) return false;
    if (dailyStartTimeSelectionDate !== currentDate) {
        updateDailyStartTimeControls();
        return false;
    }

    const selectedMachines = new Set([...dailyStartTimeMachineInputs]
        .filter(input => input.checked && !input.disabled && typeof input.value === 'string' && input.value.trim())
        .map(input => input.value));
    if (selectedMachines.size === 0) return false;

    const targets = records.filter(record => record.date === currentDate && selectedMachines.has(record.machine));
    if (targets.length === 0) return false;

    const updatedAt = Date.now();
    let changed = false;
    targets.forEach(record => {
        const changeStart = startTime && (record.startTime !== startTime || record._startTimeMode !== 'manual');
        const changeEnd = endTime && record.endTime !== endTime;
        if (!changeStart && !changeEnd) return;
        if (changeStart) {
            record.startTime = startTime;
            markDailyStartTimeManual(record);
        } else preserveDailyStartTimeSource(record);
        if (changeEnd) record.endTime = endTime;
        markSyncUpdated(record, updatedAt);
        changed = true;
    });
    if (startTime && refreshInheritedDailyStartTimes({
        afterDate: currentDate, machines: new Set(targets.map(record => record.machine)), updatedAt
    })) changed = true;
    if (!changed) return false;

    saveRecords();
    renderRecords();
    return true;
}

// Update a specific field in a record
function updateRecord(id, field, value, options = {}) {
    if (!canWriteAppData()) return;

    const record = records.find(r => r.id == id);
    if (!record) return;

    const nextValue = field === 'count' || field === 'orderCount' ? parseInt(value) || 0 : value;
    let changed = record[field] !== nextValue;
    if (!changed && field !== 'product') return;
    const updatedAt = Date.now();
    if (changed) {
        if (field === 'startTime') markDailyStartTimeManual(record);
        else preserveDailyStartTimeSource(record);
        record[field] = nextValue;
        record[DAILY_RECORD_UPDATED_AT_FIELD] = updatedAt;
    }

    if (field === 'startTime' && isValidDailyStartTime(normalizeTime(value))) {
        refreshInheritedDailyStartTimes({ afterDate: record.date, machines: new Set([record.machine]), updatedAt });
    }

    if (field === 'product' && options.propagateProduct !== false) {
        const realToday = new Date().toLocaleDateString('sv-SE');
        if (record.date >= realToday) {
            records.forEach(futureRecord => {
                if (futureRecord.date > record.date &&
                    futureRecord.machine === record.machine &&
                    futureRecord.count === 0 && futureRecord.product !== value) {
                    preserveDailyStartTimeSource(futureRecord);
                    futureRecord.product = value;
                    futureRecord[DAILY_RECORD_UPDATED_AT_FIELD] = updatedAt;
                    changed = true;
                }
            });
        }
    }

    if (!changed) return;
    saveRecords();
    calculateAndDisplayStats();
}

function updateRecordLive(id, field, value) {
    updateRecord(id, field, value, { propagateProduct: false });
}

// Calculate Duration
function calculateDuration(start, end) {
    if (!start || !end) return { h: 0, m: 0, totalMinutes: 0 };
    const s = start.split(':').map(Number);
    const e = end.split(':').map(Number);
    let diff = (e[0] * 60 + e[1]) - (s[0] * 60 + s[1]);
    if (diff < 0) diff += 24 * 60;

    const h = Math.floor(diff / 60);
    const m = diff % 60;
    return { h, m, totalMinutes: diff };
}

// Save to LocalStorage and Firebase (with enhanced reliability)
function saveRecords(triggerHistory = true) {
    if (!canWriteAppData()) return false;

    try {
        records = normalizeDailyRecords(records);
        safeLocalStorageSetItem(LS_KEY, JSON.stringify(records));
        scheduleDailyBackupRefresh();
        if (triggerHistory) triggerHistorySave();
    } catch (e) {
        console.error('LocalStorage save failed:', e);
    }

    if (database) {
        if (Array.isArray(records) && records.length === 0) {
            console.warn('BLOCKED: Attempted to save empty records array to Firebase');
            return;
        }
        if (dailyRecordsSync) return dailyRecordsSync.save(records, { automatic: !triggerHistory });
    }
}

// Google Sheets Synchronization
async function syncToGoogleSheets(recordsToSync) {
    const GAS_URL = 'https://script.google.com/macros/s/AKfycbxU3MdLFS_1LxJ1T1dFpt0QVN2PejD3QBnSHxaVfN9edGjNuRU6IJkmg9csfRtlvzba/exec';

    // Only send data that has content
    const activeRecords = recordsToSync.filter(r => r.count > 0 || (r.product && r.product !== ''));

    if (activeRecords.length === 0) return;

    try {
        await fetch(GAS_URL, {
            method: 'POST',
            mode: 'no-cors', // Important for GAS
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                floor: '2F',
                records: activeRecords
            }),
        });
        console.log('Synced to Google Sheets (2F)');
    } catch (e) {
        console.error('Google Sheets sync failed:', e);
    }
}

// Google Sheets Synchronization for Roll Stock
async function syncRollToGoogleSheets(year, month) {
    const GAS_URL = 'https://script.google.com/macros/s/AKfycbzOetoYvk0WkzIa9LsgcODc5qfnsUJbyT_PZVSfZLWxQPaA0x9V2T7OLQqfM3w5zShP/exec';

    const key = `${year}-${month}`;
    const data = rollAllData[key];
    if (!data) return;

    const daysInMonth = new Date(year, month, 0).getDate();
    const records = [];

    // 1. Add Carryover Row (Matches UI top row)
    const carryRow = {
        date: "繰越分",
        filmDel: "", filmProd: "", filmRem: data.film.carryover || 0,
        plainDel: "", plainProd: "", plainRem: data.plain.carryover || 0,
        plain2Del: "", plain2Prod: "", plain2Rem: data.plain2.carryover || 0,
        eogDel: "", eogProd: "", eogRem: data.eog.carryover || 0
    };
    records.push(carryRow);

    // 2. Calculate daily balances and add ALL days (even if 0) to match the table exactly
    const currentBalances = {};
    ROLL_TYPES.forEach(type => {
        currentBalances[type] = data[type].carryover || 0;
    });

    for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(year, month - 1, d);
        const dayOfWeek = ROLL_DAY_NAMES[dateObj.getDay()];
        const row = {
            date: `${year}/${month}/${d} (${dayOfWeek})`,
        };

        ROLL_TYPES.forEach(type => {
            const dData = (data[type].days && data[type].days[d]) || {};
            const del = dData.delivery || 0;
            const prod = dData.production || 0;
            currentBalances[type] = currentBalances[type] + del - prod;

            row[`${type}Del`] = del || ""; // Use empty string for 0 to keep it clean
            row[`${type}Prod`] = prod || "";
            row[`${type}Rem`] = currentBalances[type];
        });

        records.push(row);
    }

    try {
        await fetch(GAS_URL, {
            method: 'POST',
            mode: 'no-cors',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                floor: 'ロール在庫表',
                year: year,
                month: month,
                records: records
            }),
        });
        console.log(`Synced Roll Stock for ${year}/${month} to Google Sheets`);
    } catch (e) {
        console.error('Roll Stock Google Sheets sync failed:', e);
    }
}

// Render Records
function renderRecords() {
    const dayRecords = records.filter(r => r.date === currentDate)
        .sort((a, b) => a.machine.localeCompare(b.machine));

    updateDailyStartTimeControls();
    recordsList.innerHTML = '';

    dayRecords.forEach(record => {
        const { h, m } = calculateDuration(record.startTime, record.endTime);
        const tr = document.createElement('tr');

        tr.innerHTML = `
            <td class="machine-cell"><span class="machine-badge">${SharedSync.escapeHtml(record.machine)}</span></td>
            <td class="product-cell">
                <div class="combobox-wrapper">
                    <input type="text" class="inline-input product-combobox-input" value="${SharedSync.escapeHtml(record.product)}"
                           placeholder="選択または入力..."
                           onfocus="openComboboxMenu(this, ${record.id})"
                           oninput="filterComboboxMenu(this); updateRecordLive(${record.id}, 'product', this.value)"
                           onblur="handleComboboxBlur(this, ${record.id})">
                    <span class="combobox-arrow" onclick="toggleComboboxMenu(this.previousElementSibling, ${record.id})">▼</span>
                    <div class="combobox-dropdown" style="display: none;"></div>
                </div>
            </td>
            <td class="time-cell">
                <input type="text" class="inline-input" value="${SharedSync.escapeHtml(record.startTime)}" 
                       placeholder="HH:mm" inputmode="numeric" onfocus="this.select()"
                       oninput="updateRecordLive(${record.id}, 'startTime', this.value)"
                       onblur="if (this.value !== this.defaultValue) { this.value = normalizeTime(this.value); updateRecord(${record.id}, 'startTime', this.value); }" >
            </td>
            <td class="time-cell">
                <input type="text" class="inline-input" value="${SharedSync.escapeHtml(record.endTime)}" 
                       placeholder="HH:mm" inputmode="numeric" onfocus="this.select()"
                       oninput="updateRecordLive(${record.id}, 'endTime', this.value)"
                       onblur="this.value = normalizeTime(this.value); updateRecord(${record.id}, 'endTime', this.value)" >
            </td>


            <td class="count-cell">
                <input type="number" class="inline-input" value="${record.count == 0 ? '' : record.count}" 
                       oninput="updateRecordLive(${record.id}, 'count', this.value)"
                       onblur="updateRecord(${record.id}, 'count', this.value)">
            </td>
        `;
        recordsList.appendChild(tr);
    });

    calculateAndDisplayStats();
    renderTrashList();
}

// Trash Management Logic
window.toggleTrashArea = function() {
    const panel = document.getElementById('trash-panel');
    const btn = document.getElementById('toggleTrashBtn');
    if (panel.style.display === 'none') {
        panel.style.display = 'block';
        btn.innerText = '削除パネルを閉じる';
        renderTrashList();
    } else {
        panel.style.display = 'none';
        btn.innerText = '削除パネルを表示';
    }
};

function renderTrashList() {
    const listContainer = document.getElementById('trash-list-container');
    if (!listContainer) return;
    
    const dayRecords = records.filter(r => r.date === currentDate);
    listContainer.innerHTML = '';
    
    if (dayRecords.length === 0) {
        listContainer.innerHTML = '<p style="font-size: 0.85rem; color: var(--text-muted);">削除できる項目がありません。</p>';
        return;
    }
    
    dayRecords.forEach(record => {
        const chip = document.createElement('div');
        chip.style.cssText = `
            display: flex;
            align-items: center;
            gap: 0.5rem;
            background: white;
            border: 1px solid #feb2b2;
            border-radius: 20px;
            padding: 4px 12px;
            font-size: 0.85rem;
            cursor: pointer;
            transition: all 0.2s;
            user-select: none;
        `;
        chip.innerHTML = `
            <span style="font-weight: 600; color: #c53030;">${SharedSync.escapeHtml(record.machine)}</span>
            <span style="color: #718096; max-width: 100px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap;">${SharedSync.escapeHtml(record.product || '(未入力)')}</span>
            <svg width="12" height="12" fill="#e53e3e" viewBox="0 0 16 16">
                <path d="M5.5 5.5A.5.5 0 0 1 6 6v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm2.5 0a.5.5 0 0 1 .5.5v6a.5.5 0 0 1-1 0V6a.5.5 0 0 1 .5-.5zm3 .5a.5.5 0 0 0-1 0v6a.5.5 0 0 0 1 0V6z"/>
                <path fill-rule="evenodd" d="M14.5 3a1 1 0 0 1-1 1H13v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V4h-.5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1H6a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1h3.5a1 1 0 0 1 1 1v1zM4.118 4 4 4.059V13a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V4.059L11.882 4H4.118zM2.5 3V2h11v1h-11z"/>
            </svg>
        `;
        chip.onmouseover = () => { chip.style.background = '#fff5f5'; chip.style.transform = 'translateY(-1px)'; };
        chip.onmouseout = () => { chip.style.background = 'white'; chip.style.transform = 'none'; };
        chip.onclick = () => deleteRecord(record.id);
        listContainer.appendChild(chip);
    });
}


// Helper to update duration text immediately after time change
window.getDurationLabel = (id, newStart, newEnd) => {
    const record = records.find(r => r.id == id);
    const start = newStart || record.startTime;
    const end = newEnd || record.endTime;
    const { h, m } = calculateDuration(start, end);
    return `${h}時間 ${m}分`;
};

function calculateAndDisplayStats() {
    const dayRecords = records.filter(r => r.date === currentDate);
    let totalCount = 0;
    let totalNo6 = 0;
    let totalHanaponSmall = 0;
    let totalHanaponLarge = 0;
    let totalMinutes = 0;
    let activeEntries = 0;

    dayRecords.forEach(r => {
        if (r.count > 0 || r.product !== '') {
            totalCount += r.count;

            // Specific product totals
            const p = r.product.trim();
            if (p === 'No.6') totalNo6 += r.count;
            if (p === '鼻ぽん小') totalHanaponSmall += r.count;
            if (p === '鼻ぽん大') totalHanaponLarge += r.count;

            const { totalMinutes: mins } = calculateDuration(r.startTime, r.endTime);
            totalMinutes += mins;
            activeEntries++;
        }
    });

    if (dayTotalEl) dayTotalEl.textContent = totalCount.toLocaleString();
    const no6TotalEl = document.getElementById('no6-total-count');
    if (no6TotalEl) no6TotalEl.textContent = totalNo6.toLocaleString();
    const hanaponTotalEl = document.getElementById('hanapon-s-total-count');
    if (hanaponTotalEl) hanaponTotalEl.textContent = totalHanaponSmall.toLocaleString();
    const hanaponLTotalEl = document.getElementById('hanapon-l-total-count');
    if (hanaponLTotalEl) hanaponLTotalEl.textContent = totalHanaponLarge.toLocaleString();

    if (avgDurationEl) {
        if (activeEntries > 0) {
            const avgMins = totalMinutes / activeEntries;
            const h = Math.floor(avgMins / 60);
            const m = Math.floor(avgMins % 60);
            avgDurationEl.textContent = `${h}h ${m.toString().padStart(2, '0')}m`;
        } else {
            avgDurationEl.textContent = '0h 00m';
        }
    }
}

// Reset a row
function clearRow(id) {
    if (!canWriteAppData()) return;

    const record = records.find(r => r.id == id);
    if (!record || (record.product === '' && record.count === 0)) return;
    preserveDailyStartTimeSource(record);
    record.product = '';
    record.count = 0;
    record[DAILY_RECORD_UPDATED_AT_FIELD] = Date.now();
    saveRecords();
    renderRecords();
}

// Delete a row
function deleteRecord(id) {
    if (!canWriteAppData()) return;

    if (confirm('この項目を削除してもよろしいですか？')) {
        records = records.filter(r => r.id != id);
        saveRecords();
        renderRecords();
    }
}


// Expose functions to global scope for inline events
window.updateRecord = updateRecord;
window.deleteRecord = deleteRecord;
window.clearRow = clearRow;
window.getDurationLabel = getDurationLabel;
window.switchView = switchView;
window.isMobileDevice = isMobileDevice;
window.normalizeTime = normalizeTime;

// ==========================================
// ========== Roll Stock Management ==========
// ==========================================


function isRollHoliday(year, month, day) {
    const key = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return isJapaneseHoliday(key);
}

function normalizeRollDays(value) {
    if (!value || typeof value !== 'object') return {};

    const normalizedDays = {};
    Object.keys(value).forEach(rawDay => {
        if (!/^\d+$/.test(rawDay)) return;

        const day = Number.parseInt(rawDay, 10);
        const dayData = value[rawDay];
        if (day < 1 || day > 31 || !dayData || typeof dayData !== 'object' || Array.isArray(dayData)) return;

        // Realtime Database may return a numeric-key map such as { "1": ... }
        // as an array. Canonical day keys keep every date stable after syncing.
        normalizedDays[String(day)] = dayData;
    });
    return normalizedDays;
}

function normalizeRollData(value) {
    if (!value || typeof value !== 'object' || Array.isArray(value)) return {};

    let normalized;
    try {
        normalized = JSON.parse(JSON.stringify(value));
    } catch (error) {
        console.warn('Roll data normalization skipped:', error);
        return {};
    }

    Object.keys(normalized).forEach(key => {
        const monthData = normalized[key];
        if (!monthData || typeof monthData !== 'object' || Array.isArray(monthData)) return;

        ROLL_TYPES.forEach(type => {
            if (!monthData[type] || typeof monthData[type] !== 'object' || Array.isArray(monthData[type])) {
                monthData[type] = { carryover: 0, days: {} };
            } else {
                monthData[type].days = normalizeRollDays(monthData[type].days);
            }
        });
    });

    return normalized;
}

;

function initRollStock() {
    loadRollData();
    if (database && window.SharedSync && !rollDataSync) {
        rollDataSync = SharedSync.createPathSync({
            database,
            path: ROLL_DB_PATH,
            viewSelector: '#stock-view-container',
            emptyValue: {},
            pendingStorageKey: ROLL_STORAGE_KEY + '_pending_sync',
            serverSnapshotStorageKey: ROLL_STORAGE_KEY + '_server_snapshot',
            normalize: normalizeRollData,
            // Keep the new empty category while reconciling with older snapshots.
            mergeInitial: true,
            getLocal: () => rollAllData,
            setLocal: value => {
                rollAllData = value;
                safeLocalStorageSetItem(ROLL_STORAGE_KEY, JSON.stringify(rollAllData));
                scheduleDailyBackupRefresh();
            },
            onRemote: (value, meta) => {
                if (!SharedSync.canRenderView('#stock-view-container', meta)) return;
                if (stockViewContainer.style.display === 'block') renderRollStock();
            }
        });
    }
    setupRollSelectors();
    setupRollEventListeners();
    setupRollLifecycleSync();
}

function loadRollData() {
    const stored = safeLocalStorageGetItem(ROLL_STORAGE_KEY);
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            if (parsed && Object.keys(parsed).length > 0) {
                rollAllData = parsed;
            } else {
                // If parsed data is empty or invalid, use initial data
                rollAllData = JSON.parse(JSON.stringify(ROLL_INITIAL_DATA));
            }
        } catch (e) {
            // If JSON parsing fails, use initial data
            console.error("Error parsing roll data from localStorage, using initial data:", e);
            rollAllData = JSON.parse(JSON.stringify(ROLL_INITIAL_DATA));
        }
    } else {
        // If no data in localStorage, use initial data
        rollAllData = JSON.parse(JSON.stringify(ROLL_INITIAL_DATA));
    }
    rollAllData = normalizeRollData(rollAllData);
    // Merge initial data (don't overwrite user edits)
    Object.keys(ROLL_INITIAL_DATA).forEach(key => {
        if (!rollAllData[key]) {
            rollAllData[key] = JSON.parse(JSON.stringify(ROLL_INITIAL_DATA[key]));
        }
    });
    // Ensure days objects exist
    Object.keys(rollAllData).forEach(key => {
        ROLL_TYPES.forEach(type => {
            if (!rollAllData[key][type]) rollAllData[key][type] = { carryover: 0, days: {} };
            if (!rollAllData[key][type].days) rollAllData[key][type].days = {};
        });
    });
}

function setupRollSelectors() {
    const yearSel = document.getElementById('yearSelectStock');
    const monthSel = document.getElementById('monthSelectStock');
    if (!yearSel || !monthSel) return;

    for (let y = 2024; y <= 2100; y++) {
        const opt = document.createElement('option');
        opt.value = y; opt.textContent = y;
        yearSel.appendChild(opt);
    }
    yearSel.value = rollCurrentYear;

    for (let m = 1; m <= 12; m++) {
        const opt = document.createElement('option');
        opt.value = m; opt.textContent = m;
        monthSel.appendChild(opt);
    }
    monthSel.value = rollCurrentMonth;
}

function setupRollEventListeners() {
    document.getElementById('yearSelectStock')?.addEventListener('change', (e) => {
        rollCurrentYear = parseInt(e.target.value);
        renderRollStock();
    });
    document.getElementById('monthSelectStock')?.addEventListener('change', (e) => {
        rollCurrentMonth = parseInt(e.target.value);
        renderRollStock();
    });
    document.getElementById('prevMonthStock')?.addEventListener('click', () => {
        rollCurrentMonth--;
        if (rollCurrentMonth < 1) { rollCurrentMonth = 12; rollCurrentYear--; }
        updateRollSelectors();
        renderRollStock();
    });
    document.getElementById('nextMonthStock')?.addEventListener('click', () => {
        rollCurrentMonth++;
        if (rollCurrentMonth > 12) { rollCurrentMonth = 1; rollCurrentYear++; }
        updateRollSelectors();
        renderRollStock();
    });
}

function updateRollSelectors() {
    document.getElementById('yearSelectStock').value = rollCurrentYear;
    document.getElementById('monthSelectStock').value = rollCurrentMonth;
}

function saveRollData() {
    if (!canWriteAppData()) return false;
    safeLocalStorageSetItem(ROLL_STORAGE_KEY, JSON.stringify(rollAllData));
                scheduleDailyBackupRefresh();
    triggerHistorySave();
    if (database) {
        // 空データ保護: データが空の場合はFirebaseへの書き込みをブロック
        if (Object.keys(rollAllData).length === 0) {
            console.warn('BLOCKED: Attempted to save empty rollAllData to Firebase');
            return false;
        }
        if (rollDataSync && rollDataSync.save(rollAllData) === false) return false;
    }

    // Sync to Google Sheets (Temporarily disabled)
    // syncRollToGoogleSheets(rollCurrentYear, rollCurrentMonth);

    const status = document.getElementById('saveStatusStock');
    if (status) {
        const now = new Date();
        status.textContent = `最終保存: ${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
    }
    return true;
}

function getRollMonthData(year, month) {
    const key = `${year}-${month}`;
    if (!rollAllData[key]) {
        // Try to find carryover from previous month automatically
        const prevMonth = month === 1 ? 12 : month - 1;
        const prevYear = month === 1 ? year - 1 : year;
        const prevKey = `${prevYear}-${prevMonth}`;

        let initialCarry = { film: 0, plain: 0, eog: 0, plain2: 0 };

        if (rollAllData[prevKey]) {
            const pData = rollAllData[prevKey];
            const pDays = new Date(prevYear, prevMonth, 0).getDate();
            ROLL_TYPES.forEach(type => {
                let bal = pData[type].carryover || 0;
                for (let d = 1; d <= pDays; d++) {
                    const dData = (pData[type].days && pData[type].days[d]) || {};
                    bal = bal + (dData.delivery || 0) - (dData.production || 0);
                }
                initialCarry[type] = bal;
            });
        }

        rollAllData[key] = {
            film: { carryover: initialCarry.film, days: {} },
            plain: { carryover: initialCarry.plain, days: {} },
            eog: { carryover: initialCarry.eog, days: {} },
            plain2: { carryover: initialCarry.plain2, days: {} }
        };
    }
    ROLL_TYPES.forEach(type => {
        if (!rollAllData[key][type]) rollAllData[key][type] = { carryover: 0, days: {} };
        rollAllData[key][type].days = normalizeRollDays(rollAllData[key][type].days);
    });
    return rollAllData[key];
}

function renderRollStock() {
    const data = getRollMonthData(rollCurrentYear, rollCurrentMonth);
    const daysInMonth = new Date(rollCurrentYear, rollCurrentMonth, 0).getDate();
    const body = document.getElementById('inventoryBodyStock');
    if (!body) return;

    body.innerHTML = '';

    // Carryover Row
    const carryRow = document.createElement('tr');
    carryRow.style.background = 'var(--bg-main)';
    carryRow.style.borderBottom = '2px solid var(--border)';
    let carryHtml = '<td style="font-weight:700; padding:0.75rem; white-space:nowrap;">繰越分</td>';
    ROLL_TYPES.forEach(type => {
        carryHtml += `<td></td><td></td><td><input type="number" class="carry-input" data-type="${type}" value="${data[type].carryover || 0}" style="font-weight:700; color:var(--primary)"></td>`;
    });
    carryRow.innerHTML = carryHtml;
    body.appendChild(carryRow);

    carryRow.querySelectorAll('.carry-input').forEach(input => {
        const saveCarryover = (value, flushNow = false) => {
            const type = input.dataset.type;
            const currentData = getRollMonthData(rollCurrentYear, rollCurrentMonth);
            currentData[type].carryover = parseRollInputValue(value);
            markSyncUpdated(currentData[type]);
            propagateCarryover(rollCurrentYear, rollCurrentMonth, false);
            recalculateRollStock();
            autoSaveRoll({ flushNow });
        };
        input.addEventListener('input', (e) => {
            rollLastEditTime = Date.now();
            saveCarryover(e.target.value);
        });
        input.addEventListener('change', (e) => saveCarryover(e.target.value, true));
        input.addEventListener('blur', flushRollPendingSave);
        input.addEventListener('focus', (e) => e.target.select());
    });

    // Daily Rows
    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(rollCurrentYear, rollCurrentMonth - 1, day);
        const w = date.getDay();
        const holiday = isRollHoliday(rollCurrentYear, rollCurrentMonth, day);
        const tr = document.createElement('tr');

        const today = new Date();
        const isToday = today.getFullYear() === rollCurrentYear &&
            today.getMonth() === rollCurrentMonth - 1 &&
            today.getDate() === day;

        if (isToday) tr.className = 'row-today-stock';
        else if (w === 0) tr.className = 'row-sunday-stock';
        else if (holiday) tr.className = 'row-holiday-stock';
        else if (w === 6) tr.className = 'row-saturday-stock';

        let dayLabel = `${rollCurrentMonth}/${day}`;
        let dayTag = `<span style="margin-left:4px; font-size:0.75rem; color:var(--text-muted);">${ROLL_DAY_NAMES[w]}</span>`;
        if (w === 0) dayTag = `<span style="margin-left:4px; font-size:0.75rem; color:var(--danger);">${ROLL_DAY_NAMES[w]}</span>`;
        if (w === 6) dayTag = `<span style="margin-left:4px; font-size:0.75rem; color:var(--primary);">${ROLL_DAY_NAMES[w]}</span>`;
        if (holiday) dayTag = `<span style="margin-left:4px; font-size:0.7rem; padding:1px 4px; border-radius:3px; background:rgba(245,158,11,0.1); color:#f59e0b;">祝</span>`;

        let rowHtml = `<td style="padding:0.5rem; white-space:nowrap;">${dayLabel}${dayTag}</td>`;
        ROLL_TYPES.forEach(type => {
            const dData = (data[type].days && data[type].days[day]) || {};
            rowHtml += `<td><input type="number" min="0" class="stock-input" data-type="${type}" data-day="${day}" data-field="delivery" value="${dData.delivery || ''}" placeholder="–"></td>`;
            rowHtml += `<td><input type="number" min="0" class="stock-input" data-type="${type}" data-day="${day}" data-field="production" value="${dData.production || ''}" placeholder="–"></td>`;
            rowHtml += `<td id="rem-${type}-${day}" class="remaining-cell-stock">0</td>`;
        });
        tr.innerHTML = rowHtml;
        body.appendChild(tr);

        tr.querySelectorAll('input').forEach(input => {
            const saveDailyValue = (target, flushNow = false) => {
                const type = target.dataset.type;
                const d = target.dataset.day;
                const field = target.dataset.field;
                const val = parseRollInputValue(target.value);

                const currentData = getRollMonthData(rollCurrentYear, rollCurrentMonth);

                if (!currentData[type].days) currentData[type].days = {};
                if (!currentData[type].days[d]) currentData[type].days[d] = {};
                // Zero is rendered as an empty input, but remains explicit in
                // storage so an older cached value cannot come back later.
                currentData[type].days[d][field] = val;
                markSyncUpdated(currentData[type].days[d]);

                propagateCarryover(rollCurrentYear, rollCurrentMonth, false);
                recalculateRollStock();
                autoSaveRoll({ flushNow });
            };
            input.addEventListener('input', (e) => {
                rollLastEditTime = Date.now();
                saveDailyValue(e.target);
            });
            input.addEventListener('change', (e) => saveDailyValue(e.target, true));
            input.addEventListener('blur', flushRollPendingSave);
            input.addEventListener('focus', (e) => e.target.select());
        });
    }

    recalculateRollStock();
}

function parseRollInputValue(value) {
    const parsed = Number.parseInt(value, 10);
    return Number.isFinite(parsed) ? parsed : 0;
}

function setupRollLifecycleSync() {
    if (rollLifecycleSyncBound) return;
    rollLifecycleSyncBound = true;

    const flushBeforeSuspend = () => flushRollPendingSave();
    window.addEventListener('pagehide', flushBeforeSuspend);
    window.addEventListener('freeze', flushBeforeSuspend);
    document.addEventListener('visibilitychange', () => {
        if (document.visibilityState === 'hidden') flushBeforeSuspend();
    });
    window.addEventListener('online', () => {
        if (rollDataSync) rollDataSync.flush();
    });
    window.addEventListener('pageshow', () => {
        if (rollDataSync) rollDataSync.flush();
    });
}

function flushRollPendingSave() {
    if (rollAutoSaveTimer) {
        clearTimeout(rollAutoSaveTimer);
        rollAutoSaveTimer = null;
    }
    if (rollHasUnsyncedChanges && saveRollData()) {
        rollHasUnsyncedChanges = false;
    }
    if (rollDataSync) rollDataSync.flush();
}

function autoSaveRoll(options = {}) {
    const flushNow = options.flushNow === true;
    // Save to local storage immediately so iOS can safely suspend the page.
    safeLocalStorageSetItem(ROLL_STORAGE_KEY, JSON.stringify(rollAllData));
                scheduleDailyBackupRefresh();
    triggerHistorySave();
    rollHasUnsyncedChanges = true;

    if (rollAutoSaveTimer) clearTimeout(rollAutoSaveTimer);
    if (flushNow) {
        flushRollPendingSave();
        return;
    }
    rollAutoSaveTimer = setTimeout(() => {
        rollAutoSaveTimer = null;
        flushRollPendingSave();
    }, 200);
}

function recalculateRollStock() {
    const data = getRollMonthData(rollCurrentYear, rollCurrentMonth);
    const daysInMonth = new Date(rollCurrentYear, rollCurrentMonth, 0).getDate();

    // Get real current date data for summary cards
    const now = new Date();
    const realYear = now.getFullYear();
    const realMonth = now.getMonth() + 1;
    const realMonthData = getRollMonthData(realYear, realMonth);
    const realDaysInMonth = new Date(realYear, realMonth, 0).getDate();

    ROLL_TYPES.forEach(type => {
        // 1. Calculate and Update Viewed Table
        let current = data[type].carryover || 0;
        for (let d = 1; d <= daysInMonth; d++) {
            const dData = (data[type].days && data[type].days[d]) || {};
            current = current + (dData.delivery || 0) - (dData.production || 0);

            const cell = document.getElementById(`rem-${type}-${d}`);
            if (cell) {
                cell.textContent = current;
                cell.classList.toggle('low-stock-stock', current <= STOCK_LOW_THRESHOLD && current >= 0);
                cell.style.color = current < 0 ? 'var(--danger)' : '';
            }
        }

        // 2. Calculate Real Today's Inventory for Summary Cards
        let realInventory = realMonthData[type].carryover || 0;
        let realDelivery = 0;
        let realProduction = 0;
        for (let d = 1; d <= realDaysInMonth; d++) {
            const dData = (realMonthData[type].days && realMonthData[type].days[d]) || {};
            realDelivery += (dData.delivery || 0);
            realProduction += (dData.production || 0);
            realInventory = realInventory + (dData.delivery || 0) - (dData.production || 0);
        }

        // Update summary cards with REAL inventory status
        const carryEl = document.getElementById(`${type}CarryoverStock`);
        const curEl = document.getElementById(`${type}CurrentStock`);

        if (carryEl) carryEl.textContent = realMonthData[type].carryover || 0;
        if (curEl) {
            curEl.textContent = realInventory;
            curEl.classList.toggle('low-stock-stock', realInventory <= STOCK_LOW_THRESHOLD && realInventory >= 0);
            curEl.style.color = realInventory < 0 ? 'var(--danger)' : '';
        }
    });

    renderRollFooter(data, daysInMonth);
}

function propagateCarryover(year, month, persist = true) {
    let currentYear = year;
    let currentMonth = month;

    // Propagate up to 24 months ahead
    for (let i = 0; i < 24; i++) {
        const currentKey = `${currentYear}-${currentMonth}`;
        const currentData = rollAllData[currentKey];
        if (!currentData) break;

        const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
        const nextYear = currentMonth === 12 ? currentYear + 1 : currentYear;
        const nextKey = `${nextYear}-${nextMonth}`;

        const daysInMonth = new Date(currentYear, currentMonth, 0).getDate();
        const balances = {};
        ROLL_TYPES.forEach(type => {
            let bal = currentData[type].carryover || 0;
            const days = currentData[type].days || {};
            for (let d = 1; d <= daysInMonth; d++) {
                const dData = days[d] || {};
                bal = bal + (dData.delivery || 0) - (dData.production || 0);
            }
            balances[type] = bal;
        });

        if (rollAllData[nextKey]) {
            let changed = false;
            ROLL_TYPES.forEach(type => {
                if (rollAllData[nextKey][type].carryover !== balances[type]) {
                    rollAllData[nextKey][type].carryover = balances[type];
                    changed = true;
                }
            });
            if (!changed) break;
            currentYear = nextYear;
            currentMonth = nextMonth;
        } else {
            break;
        }
    }
    if (persist) {
        safeLocalStorageSetItem(ROLL_STORAGE_KEY, JSON.stringify(rollAllData));
        scheduleDailyBackupRefresh();
        triggerHistorySave();
    }
}

function renderRollFooter(data, daysInMonth) {
    const foot = document.getElementById('inventoryFootStock');
    if (!foot) return;
    foot.innerHTML = '';
    const tr = document.createElement('tr');
    tr.style.background = 'var(--bg-main)';
    tr.style.borderTop = '2px solid var(--border)';
    let html = '<td style="font-weight:700; padding:0.75rem; white-space:nowrap;">次月繰越</td>';

    ROLL_TYPES.forEach(type => {
        let delTotal = 0, prodTotal = 0;
        let rem = data[type].carryover || 0;
        for (let d = 1; d <= daysInMonth; d++) {
            const dData = (data[type].days && data[type].days[d]) || {};
            delTotal += (dData.delivery || 0);
            prodTotal += (dData.production || 0);
            rem = rem + (dData.delivery || 0) - (dData.production || 0);
        }
        html += `<td style="font-weight:700">${delTotal}</td><td style="font-weight:700">${prodTotal}</td><td style="font-weight:800; color:var(--primary)">${rem}</td>`;
    });
    tr.innerHTML = html;
    foot.appendChild(tr);
}

// Start the app after all declarations

// ==========================================
// ========== Sliver Management =============
// ==========================================

const SLIVER_STORAGE_KEY = 'sliverInventoryData';
const SLIVER_DB_PATH = `${SECRET_KEY}/${isProduction ? 'sliver_inventory' : 'sliver_inventory_dev'}`;

// Sliver types definition
const SLIVER_P_TYPES = [
    { key: 'type0', name: '1.0g 12mm [P]', shortName: '1.0g' },
    { key: 'type1', name: '1.5g 15mm [P]', shortName: '1.5g' },
    { key: 'type2', name: '2.5g 25mm [P]', shortName: '2.5g' },
    { key: 'type3', name: '0.5g 7mm [P]', shortName: '0.5g' },
    { key: 'type4', name: '4.0g 30mm [P]', shortName: '4.0g' }
];

const SLIVER_M_TYPES = [
    { key: 'type0', name: '4.0g 30mm [M]', shortName: '4.0g' },
    { key: 'type1', name: '4.5g 25mm [M]', shortName: '4.5g' },
    { key: 'type2', name: '8.0g 40mm [M]', shortName: '8.0g' },
    { key: 'type3', name: '6.0g 40mm [M]', shortName: '6.0g' },
    { key: 'type4', name: '3.2g 30mm [M]', shortName: '3.2g' }
];

const SLIVER_DAY_NAMES = ['日', '月', '火', '水', '木', '金', '土'];

let sliverAllData = {};
let sliverLastEditTime = 0;
let sliverPendingSaveContext = null;
let sliverCurrentYear = new Date().getFullYear();
let sliverCurrentMonth = new Date().getMonth() + 1;
let isFirstSliverLoad = true;

// Initial data from Excel
const SLIVER_INITIAL_DATA = {
    "2026-1": {
        "p": {
            "type0": { "name": "1.0g 12mm [P]", "carryover": 9, "days": { "16": { "incoming": 0, "morning": 1, "evening": 0 } } },
            "type1": { "name": "1.5g 15mm [P]", "carryover": 7, "days": {} },
            "type2": { "name": "2.5g 25mm [P]", "carryover": 17, "days": {} },
            "type3": { "name": "0.5g 7mm [P]", "carryover": 21, "days": {} }
        },
        "m": {
            "type0": { "name": "4.0g 30mm [M]", "carryover": 183, "days": { "7": { "incoming": 0, "morning": 5, "evening": 0 }, "8": { "incoming": 0, "morning": 5, "evening": 0 }, "9": { "incoming": 0, "morning": 5, "evening": 0 }, "10": { "incoming": 0, "morning": 4, "evening": 0 }, "11": { "incoming": 0, "morning": 5, "evening": 0 }, "14": { "incoming": 0, "morning": 5, "evening": 0 }, "15": { "incoming": 0, "morning": 4, "evening": 0 }, "16": { "incoming": 0, "morning": 5, "evening": 0 }, "20": { "incoming": 0, "morning": 4, "evening": 0 }, "21": { "incoming": 0, "morning": 2, "evening": 0 }, "22": { "incoming": 0, "morning": 4, "evening": 0 }, "23": { "incoming": 0, "morning": 2, "evening": 0 }, "24": { "incoming": 0, "morning": 2, "evening": 0 }, "27": { "incoming": 0, "morning": 4, "evening": 0 }, "28": { "incoming": 0, "morning": 2, "evening": 0 }, "29": { "incoming": 0, "morning": 4, "evening": 0 }, "30": { "incoming": 0, "morning": 2, "evening": 0 }, "31": { "incoming": 0, "morning": 5, "evening": 0 } } },
            "type1": { "name": "4.5g 25mm [M]", "carryover": 220, "days": { "7": { "incoming": 0, "morning": 12, "evening": 0 }, "8": { "incoming": 0, "morning": 15, "evening": 0 }, "9": { "incoming": 0, "morning": 12, "evening": 0 }, "10": { "incoming": 0, "morning": 18, "evening": 0 }, "11": { "incoming": 0, "morning": 17, "evening": 0 }, "14": { "incoming": 0, "morning": 16, "evening": 0 }, "15": { "incoming": 0, "morning": 23, "evening": 0 }, "16": { "incoming": 300, "morning": 17, "evening": 0 }, "17": { "incoming": 0, "morning": 18, "evening": 0 }, "20": { "incoming": 0, "morning": 12, "evening": 0 }, "21": { "incoming": 0, "morning": 19, "evening": 0 }, "22": { "incoming": 0, "morning": 18, "evening": 0 }, "23": { "incoming": 0, "morning": 20, "evening": 0 }, "24": { "incoming": 0, "morning": 16, "evening": 0 }, "27": { "incoming": 0, "morning": 13, "evening": 0 }, "28": { "incoming": 0, "morning": 14, "evening": 0 }, "29": { "incoming": 0, "morning": 16, "evening": 0 }, "30": { "incoming": 0, "morning": 18, "evening": 0 }, "31": { "incoming": 0, "morning": 15, "evening": 0 } } },
            "type2": { "name": "8.0g 40mm [M]", "carryover": 180, "days": { "7": { "incoming": 0, "morning": 6, "evening": 0 }, "8": { "incoming": 0, "morning": 2, "evening": 0 }, "9": { "incoming": 0, "morning": 5, "evening": 0 }, "10": { "incoming": 0, "morning": 2, "evening": 0 }, "11": { "incoming": 0, "morning": 2, "evening": 0 }, "14": { "incoming": 0, "morning": 3, "evening": 0 }, "15": { "incoming": 0, "morning": 2, "evening": 0 }, "16": { "incoming": 0, "morning": 6, "evening": 0 }, "20": { "incoming": 0, "morning": 2, "evening": 0 }, "21": { "incoming": 0, "morning": 2, "evening": 0 }, "22": { "incoming": 0, "morning": 3, "evening": 0 }, "23": { "incoming": 0, "morning": 1, "evening": 0 }, "24": { "incoming": 0, "morning": 2, "evening": 0 }, "27": { "incoming": 0, "morning": 4, "evening": 0 }, "28": { "incoming": 0, "morning": 2, "evening": 0 }, "29": { "incoming": 0, "morning": 2, "evening": 0 }, "30": { "incoming": 0, "morning": 2, "evening": 0 } } },
            "type3": { "name": "6.0g 40mm [M]", "carryover": 61, "days": { "7": { "incoming": 3, "morning": 0, "evening": 0 }, "8": { "incoming": 0, "morning": 1, "evening": 0 }, "9": { "incoming": 0, "morning": 1, "evening": 0 }, "20": { "incoming": 0, "morning": 6, "evening": 0 }, "21": { "incoming": 0, "morning": 2, "evening": 0 }, "22": { "incoming": 0, "morning": 3, "evening": 0 }, "23": { "incoming": 0, "morning": 1, "evening": 0 }, "24": { "incoming": 0, "morning": 4, "evening": 0 }, "27": { "incoming": 0, "morning": 2, "evening": 0 }, "28": { "incoming": 0, "morning": 6, "evening": 0 }, "29": { "incoming": 0, "morning": 2, "evening": 0 }, "30": { "incoming": 0, "morning": 2, "evening": 0 }, "31": { "incoming": 0, "morning": 4, "evening": 0 } } }
        }
    },
    "2026-2": {
        "p": {
            "type0": { "name": "1.0g 12mm [P]", "carryover": 8, "days": {} },
            "type1": { "name": "1.5g 15mm [P]", "carryover": 7, "days": {} },
            "type2": { "name": "2.5g 25mm [P]", "carryover": 17, "days": {} },
            "type3": { "name": "0.5g 7mm [P]", "carryover": 21, "days": {} }
        },
        "m": {
            "type0": { "name": "4.0g 30mm [M]", "carryover": 120, "days": { "2": { "incoming": 0, "morning": 6, "evening": 0 }, "3": { "incoming": 0, "morning": 4, "evening": 0 }, "4": { "incoming": 0, "morning": 5, "evening": 0 }, "5": { "incoming": 0, "morning": 5, "evening": 0 }, "6": { "incoming": 0, "morning": 5, "evening": 0 }, "9": { "incoming": 0, "morning": 4, "evening": 0 }, "10": { "incoming": 0, "morning": 3, "evening": 0 }, "12": { "incoming": 0, "morning": 3, "evening": 0 }, "13": { "incoming": 0, "morning": 7, "evening": 0 }, "16": { "incoming": 0, "morning": 4, "evening": 0 }, "17": { "incoming": 0, "morning": 4, "evening": 0 }, "18": { "incoming": 0, "morning": 5, "evening": 0 }, "19": { "incoming": 0, "morning": 3, "evening": 0 }, "20": { "incoming": 0, "morning": 5, "evening": 0 }, "24": { "incoming": 100, "morning": 5, "evening": 0 }, "25": { "incoming": 0, "morning": 3, "evening": 0 }, "26": { "incoming": 0, "morning": 4, "evening": 0 }, "27": { "incoming": 0, "morning": 5, "evening": 0 } } },
            "type1": { "name": "4.5g 25mm [M]", "carryover": 211, "days": { "2": { "incoming": 0, "morning": 16, "evening": 0 }, "3": { "incoming": 0, "morning": 16, "evening": 0 }, "4": { "incoming": 0, "morning": 16, "evening": 0 }, "5": { "incoming": 0, "morning": 16, "evening": 0 }, "6": { "incoming": 0, "morning": 17, "evening": 0 }, "9": { "incoming": 0, "morning": 17, "evening": 0 }, "10": { "incoming": 0, "morning": 16, "evening": 0 }, "12": { "incoming": 200, "morning": 16, "evening": 0 }, "13": { "incoming": 0, "morning": 16, "evening": 0 }, "16": { "incoming": 0, "morning": 14, "evening": 0 }, "17": { "incoming": 0, "morning": 14, "evening": 0 }, "18": { "incoming": 0, "morning": 13, "evening": 0 }, "19": { "incoming": 0, "morning": 13, "evening": 0 }, "20": { "incoming": 0, "morning": 17, "evening": 0 }, "24": { "incoming": 0, "morning": 16, "evening": 0 }, "25": { "incoming": 0, "morning": 16, "evening": 0 }, "26": { "incoming": 0, "morning": 12, "evening": 0 }, "27": { "incoming": 0, "morning": 14, "evening": 0 } } },
            "type2": { "name": "8.0g 40mm [M]", "carryover": 130, "days": { "3": { "incoming": 0, "morning": 2, "evening": 0 }, "4": { "incoming": 0, "morning": 3, "evening": 0 }, "5": { "incoming": 0, "morning": 3, "evening": 0 }, "6": { "incoming": 0, "morning": 3, "evening": 0 }, "9": { "incoming": 0, "morning": 3, "evening": 0 }, "10": { "incoming": 0, "morning": 2, "evening": 0 }, "12": { "incoming": 0, "morning": 3, "evening": 0 }, "13": { "incoming": 0, "morning": 3, "evening": 0 }, "16": { "incoming": 0, "morning": 3, "evening": 0 }, "17": { "incoming": 0, "morning": 3, "evening": 0 }, "18": { "incoming": 0, "morning": 2, "evening": 0 }, "19": { "incoming": 0, "morning": 3, "evening": 0 }, "20": { "incoming": 0, "morning": 3, "evening": 0 }, "24": { "incoming": 0, "morning": 3, "evening": 0 }, "25": { "incoming": 0, "morning": 3, "evening": 0 } } },
            "type3": { "name": "6.0g 40mm [M]", "carryover": 30, "days": { "2": { "incoming": 0, "morning": 3, "evening": 0 }, "16": { "incoming": 0, "morning": 2, "evening": 0 }, "17": { "incoming": 0, "morning": 2, "evening": 0 }, "18": { "incoming": 0, "morning": 3, "evening": 0 }, "19": { "incoming": 0, "morning": 3, "evening": 0 }, "20": { "incoming": 0, "morning": 2, "evening": 0 } } }
        }
    },
    "2026-3": {
        "p": {
            "type0": { "name": "1.0g 12mm [P]", "carryover": 8, "days": {} },
            "type1": { "name": "1.5g 15mm [P]", "carryover": 7, "days": {} },
            "type2": { "name": "2.5g 25mm [P]", "carryover": 17, "days": {} },
            "type3": { "name": "0.5g 7mm [P]", "carryover": 21, "days": {} }
        },
        "m": {
            "type0": { "name": "4.0g 30mm [M]", "carryover": 137, "days": { "2": { "incoming": 0, "morning": 6, "evening": 0 }, "3": { "incoming": 0, "morning": 4, "evening": 0 }, "4": { "incoming": 0, "morning": 14, "evening": 0 }, "5": { "incoming": 0, "morning": 6, "evening": 0 }, "6": { "incoming": 0, "morning": 3, "evening": 0 }, "9": { "incoming": 0, "morning": 3, "evening": 0 }, "10": { "incoming": 0, "morning": 5, "evening": 0 }, "11": { "incoming": 0, "morning": 6, "evening": 0 }, "12": { "incoming": 0, "morning": 3, "evening": 0 }, "26": { "incoming": 100, "morning": 0, "evening": 0 } } },
            "type1": { "name": "4.5g 25mm [M]", "carryover": 137, "days": { "2": { "incoming": 0, "morning": 15, "evening": 0 }, "3": { "incoming": 0, "morning": 15, "evening": 0 }, "4": { "incoming": 0, "morning": 17, "evening": 0 }, "5": { "incoming": 220, "morning": 15, "evening": 0 }, "6": { "incoming": 0, "morning": 13, "evening": 0 }, "9": { "incoming": 0, "morning": 16, "evening": 0 }, "10": { "incoming": 0, "morning": 16, "evening": 0 }, "11": { "incoming": 0, "morning": 16, "evening": 0 }, "12": { "incoming": 0, "morning": 16, "evening": 0 }, "26": { "incoming": 200, "morning": 0, "evening": 0 } } },
            "type2": { "name": "8.0g 40mm [M]", "carryover": 88, "days": { "5": { "incoming": 80, "morning": 0, "evening": 0 }, "6": { "incoming": 0, "morning": 5, "evening": 0 }, "9": { "incoming": 0, "morning": 4, "evening": 0 }, "10": { "incoming": 0, "morning": 3, "evening": 0 }, "11": { "incoming": 0, "morning": 2, "evening": 0 }, "12": { "incoming": 0, "morning": 2, "evening": 0 } } },
            "type3": { "name": "6.0g 40mm [M]", "carryover": 15, "days": {} }
        }
    }
};

function initSliver() {
    // Load from localStorage or use initial data
    const stored = safeLocalStorageGetItem(SLIVER_STORAGE_KEY);
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            sliverAllData = parsed && typeof parsed === 'object' && !Array.isArray(parsed)
                ? parsed
                : JSON.parse(JSON.stringify(SLIVER_INITIAL_DATA));
        } catch (e) {
            sliverAllData = JSON.parse(JSON.stringify(SLIVER_INITIAL_DATA));
        }
    } else {
        sliverAllData = JSON.parse(JSON.stringify(SLIVER_INITIAL_DATA));
        safeLocalStorageSetItem(SLIVER_STORAGE_KEY, JSON.stringify(sliverAllData));
                scheduleDailyBackupRefresh();
    }

    // Ensure current month exists
    ensureSliverMonth(sliverCurrentYear, sliverCurrentMonth, false);

    // Setup month selector
    setupSliverMonthSelector();
    setupSliverSectionToggle();

    if (database && window.SharedSync && !sliverDataSync) {
        sliverDataSync = SharedSync.createPathSync({
            database,
            path: SLIVER_DB_PATH,
            viewSelector: '#sliver-view-container',
            emptyValue: {},
            pendingStorageKey: SLIVER_STORAGE_KEY + '_pending_sync',
            serverSnapshotStorageKey: SLIVER_STORAGE_KEY + '_server_snapshot',
            getLocal: () => sliverAllData,
            setLocal: value => {
                sliverAllData = value;
                safeLocalStorageSetItem(SLIVER_STORAGE_KEY, JSON.stringify(sliverAllData));
                scheduleDailyBackupRefresh();
            },
            onRemote: (value, meta) => {
                ensureSliverMonth(sliverCurrentYear, sliverCurrentMonth, true);
                if (SharedSync.canRenderView('#sliver-view-container', meta)
                    && sliverViewContainer.style.display === 'block') renderSliver();
            }
        });
    }
}

function ensureSliverMonth(year, month, shouldSave = true) {
    const key = `${year}-${month}`;
    if (!sliverAllData[key]) {
        // Try to calculate carryover from previous month
        const prevMonth = month === 1 ? 12 : month - 1;
        const prevYear = month === 1 ? year - 1 : year;
        const prevKey = `${prevYear}-${prevMonth}`;
        const prevData = sliverAllData[prevKey];

        const newMonth = { p: {}, m: {} };

        ['p', 'm'].forEach(section => {
            const types = section === 'p' ? SLIVER_P_TYPES : SLIVER_M_TYPES;
            types.forEach(t => {
                let carry = 0;
                if (prevData && prevData[section] && prevData[section][t.key]) {
                    carry = calculateSliverEndBalance(prevData[section][t.key], prevYear, prevMonth);
                }
                newMonth[section][t.key] = {
                    name: t.name,
                    carryover: carry,
                    days: {}
                };
            });
        });

        sliverAllData[key] = newMonth;
        if (shouldSave) saveSliverData(false); // 自動作成時は履歴を作動させない
    }
}

function calculateSliverEndBalance(typeData, year, month) {
    let balance = typeData.carryover || 0;
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
        const dData = (typeData.days && typeData.days[d]) || {};
        balance = balance + (dData.incoming || 0) - (dData.morning || 0) - (dData.evening || 0);
    }
    return balance;
}

function setupSliverSectionToggle() {
    const toggle = document.getElementById('sliver-section-toggle');
    const view = document.getElementById('sliver-view-container');
    if (!toggle || !view) return;

    const buttons = toggle.querySelectorAll('button[data-sliver-section]');
    for (const button of buttons) {
        button.addEventListener('click', () => {
            const section = button.dataset.sliverSection;
            if (section === view.dataset.sliverSection) return;
            flushSliverPendingSave();
            view.dataset.sliverSection = section;
            for (const option of buttons) {
                const selected = option === button;
                option.setAttribute('aria-pressed', String(selected));
                option.classList.toggle('active', selected);
            }
        });
    }
}

function setupSliverMonthSelector() {
    const yearSelect = document.getElementById('yearSelectSliver');
    const monthSelect = document.getElementById('monthSelectSliver');
    const prevBtn = document.getElementById('prevMonthSliver');
    const nextBtn = document.getElementById('nextMonthSliver');

    if (!yearSelect || !monthSelect) return;

    // Populate year options
    yearSelect.innerHTML = '';
    for (let y = 2025; y <= 2100; y++) {
        const opt = document.createElement('option');
        opt.value = y;
        opt.textContent = y;
        if (y === sliverCurrentYear) opt.selected = true;
        yearSelect.appendChild(opt);
    }

    // Populate month options
    monthSelect.innerHTML = '';
    for (let m = 1; m <= 12; m++) {
        const opt = document.createElement('option');
        opt.value = m;
        opt.textContent = m;
        if (m === sliverCurrentMonth) opt.selected = true;
        monthSelect.appendChild(opt);
    }

    yearSelect.addEventListener('change', () => {
        sliverCurrentYear = parseInt(yearSelect.value);
        ensureSliverMonth(sliverCurrentYear, sliverCurrentMonth);
        renderSliver();
    });

    monthSelect.addEventListener('change', () => {
        sliverCurrentMonth = parseInt(monthSelect.value);
        ensureSliverMonth(sliverCurrentYear, sliverCurrentMonth);
        renderSliver();
    });

    prevBtn?.addEventListener('click', () => {
        sliverCurrentMonth--;
        if (sliverCurrentMonth < 1) { sliverCurrentMonth = 12; sliverCurrentYear--; }
        yearSelect.value = sliverCurrentYear;
        monthSelect.value = sliverCurrentMonth;
        ensureSliverMonth(sliverCurrentYear, sliverCurrentMonth);
        renderSliver();
    });

    nextBtn?.addEventListener('click', () => {
        sliverCurrentMonth++;
        if (sliverCurrentMonth > 12) { sliverCurrentMonth = 1; sliverCurrentYear++; }
        yearSelect.value = sliverCurrentYear;
        monthSelect.value = sliverCurrentMonth;
        ensureSliverMonth(sliverCurrentYear, sliverCurrentMonth);
        renderSliver();
    });
}

function saveSliverData(triggerHistory = true) {
    if (!canWriteAppData()) return false;

    try {
        safeLocalStorageSetItem(SLIVER_STORAGE_KEY, JSON.stringify(sliverAllData));
                scheduleDailyBackupRefresh();
        if (triggerHistory) triggerHistorySave();
    } catch (e) {
        console.error('Sliver localStorage save failed:', e);
    }

    if (database) {
        // 空データ保護
        if (Object.keys(sliverAllData).length === 0) {
            console.warn('BLOCKED: Attempted to save empty sliverAllData to Firebase');
            return;
        }
        if (sliverDataSync) sliverDataSync.save(sliverAllData, { automatic: !triggerHistory });
    }
}

function renderSliver() {
    const key = `${sliverCurrentYear}-${sliverCurrentMonth}`;
    const data = sliverAllData[key];
    if (!data) return;

    renderSliverSection('P', data.p || {}, SLIVER_P_TYPES);
    renderSliverSection('M', data.m || {}, SLIVER_M_TYPES);
}

function renderSliverSection(section, sectionData, typesDef) {
    const thead = document.getElementById(`sliverHead${section}`);
    const tbody = document.getElementById(`sliverBody${section}`);
    const tfoot = document.getElementById(`sliverFoot${section}`);
    if (!thead || !tbody || !tfoot) return;
    document.getElementById(`sliverTable${section}`)?.style.setProperty('--sliver-stock-columns', String(typesDef.length * 4));

    const daysInMonth = new Date(sliverCurrentYear, sliverCurrentMonth, 0).getDate();
    const today = new Date().toLocaleDateString('sv-SE');

    // Build header
    let headerMain = '<tr><th rowspan="2" class="sliver-date-col">出庫日</th>';
    let headerSub = '<tr>';

    typesDef.forEach((t, i) => {
        headerMain += `<th colspan="4" class="sliver-group-${i}">${t.name}</th>`;
        headerSub += `<th class="sliver-sub-${i}"><span class="sliver-text-desktop">入庫</span><span class="sliver-text-mobile">入</span></th>`;
        headerSub += `<th class="sliver-sub-${i}"><span class="sliver-text-desktop">朝出庫</span><span class="sliver-text-mobile">朝</span></th>`;
        headerSub += `<th class="sliver-sub-${i}"><span class="sliver-text-desktop">夕出庫</span><span class="sliver-text-mobile">夕</span></th>`;
        headerSub += `<th class="sliver-sub-${i}"><span class="sliver-text-desktop">出庫後</span><span class="sliver-text-mobile">残</span></th>`;
    });

    headerMain += '</tr>';
    headerSub += '</tr>';
    thead.innerHTML = headerMain + headerSub;

    // Build carryover row
    let carryHtml = `<tr style="background: rgba(var(--primary-rgb), 0.03);"><td class="sliver-date-col" style="font-weight:700; padding:0.5rem; white-space:nowrap; border: 1px solid var(--border);">
        <span class="carryover-text-desktop">前月繰越</span>
        <span class="carryover-text-mobile">繰越</span>
    </td>`;
    typesDef.forEach((t, i) => {
        const carry = (sectionData[t.key] && sectionData[t.key].carryover) || 0;
        carryHtml += `<td colspan="3"></td>`;
        carryHtml += `<td class="sliver-remaining" style="font-weight:800; color:var(--primary);">${carry}</td>`;
    });
    carryHtml += '</tr>';

    // Build daily rows
    let rowsHtml = carryHtml;
    const balances = {};
    typesDef.forEach(t => {
        balances[t.key] = (sectionData[t.key] && sectionData[t.key].carryover) || 0;
    });

    for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(sliverCurrentYear, sliverCurrentMonth - 1, d);
        const dayOfWeek = dateObj.getDay();
        const dayName = SLIVER_DAY_NAMES[dayOfWeek];
        const dateStr = `${sliverCurrentYear}-${String(sliverCurrentMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const isToday = dateStr === today;
        const isSunday = dayOfWeek === 0;
        const isSaturday = dayOfWeek === 6;
        const isHoliday = isJapaneseHoliday(dateStr);

        let rowClass = '';
        if (isToday) rowClass = 'sliver-row-today';
        else if (isSunday) rowClass = 'sliver-row-sunday';
        else if (isSaturday) rowClass = 'sliver-row-saturday';
        else if (isHoliday) rowClass = 'sliver-row-holiday';

        let dateLabel = `${sliverCurrentMonth}/${d}(${dayName})`;

        rowsHtml += `<tr class="${rowClass}">`;
        rowsHtml += `<td class="sliver-date-col" style="font-size:0.8rem; padding:0.4rem; white-space:nowrap;">${dateLabel}</td>`;

        typesDef.forEach((t, i) => {
            const dData = (sectionData[t.key] && sectionData[t.key].days && sectionData[t.key].days[d]) || {};
            const incoming = dData.incoming || 0;
            const morning = dData.morning || 0;
            const evening = dData.evening || 0;

            balances[t.key] = balances[t.key] + incoming - morning - evening;
            const rem = balances[t.key];

            const sectionKey = section.toLowerCase();

            // 入庫
            rowsHtml += `<td><input type="number" class="sliver-input" value="${incoming || ''}" 
                data-section="${sectionKey}" data-type="${t.key}" data-day="${d}" data-field="incoming"
                oninput="updateSliverCell(this)" onblur="flushSliverPendingSave()" onfocus="this.select()"></td>`;
            // 朝出庫
            rowsHtml += `<td><input type="number" class="sliver-input" value="${morning || ''}" 
                data-section="${sectionKey}" data-type="${t.key}" data-day="${d}" data-field="morning"
                oninput="updateSliverCell(this)" onblur="flushSliverPendingSave()" onfocus="this.select()"></td>`;
            // 夕出庫
            rowsHtml += `<td><input type="number" class="sliver-input" value="${evening || ''}" 
                data-section="${sectionKey}" data-type="${t.key}" data-day="${d}" data-field="evening"
                oninput="updateSliverCell(this)" onblur="flushSliverPendingSave()" onfocus="this.select()"></td>`;
            // 出庫後 (calculated)
            const lowClass = rem <= 5 ? ' low-stock' : '';
            rowsHtml += `<td class="sliver-remaining${lowClass}" id="sliver-rem-${sectionKey}-${t.key}-${d}">${rem}</td>`;
        });

        rowsHtml += '</tr>';
    }

    tbody.innerHTML = rowsHtml;

    // Footer - monthly totals
    let footHtml = '<tr style="background: var(--bg-main); border-top: 2px solid var(--border);">';
    footHtml += '<td class="sliver-date-col" style="font-weight:700; padding:0.75rem; white-space:nowrap;">残数</td>';

    typesDef.forEach((t, i) => {
        let totalIn = 0, totalMorn = 0, totalEve = 0;
        for (let d = 1; d <= daysInMonth; d++) {
            const dData = (sectionData[t.key] && sectionData[t.key].days && sectionData[t.key].days[d]) || {};
            totalIn += (dData.incoming || 0);
            totalMorn += (dData.morning || 0);
            totalEve += (dData.evening || 0);
        }
        const finalRem = balances[t.key];
        footHtml += `<td style="font-weight:700">${totalIn || ''}</td>`;
        footHtml += `<td style="font-weight:700">${totalMorn || ''}</td>`;
        footHtml += `<td style="font-weight:700">${totalEve || ''}</td>`;
        footHtml += `<td style="font-weight:800; color:var(--primary)">${finalRem}</td>`;
    });

    footHtml += '</tr>';
    tfoot.innerHTML = footHtml;
}

function updateSliverCell(input) {
    sliverLastEditTime = Date.now();
    const section = input.dataset.section; // 'p' or 'm'
    const typeKey = input.dataset.type;
    const day = input.dataset.day;
    const field = input.dataset.field;
    let value = input.value.trim();
    value = value === '' ? 0 : parseInt(value);
    if (isNaN(value)) return;

    const key = `${sliverCurrentYear}-${sliverCurrentMonth}`;
    const monthData = sliverAllData[key];
    if (!monthData || (section !== 'p' && section !== 'm')) return;
    const typesDef = section === 'p' ? SLIVER_P_TYPES : SLIVER_M_TYPES;
    const type = typesDef.find(t => t.key === typeKey);
    if (!type) return;

    const sectionData = monthData[section] ||= {};
    const dataObj = sectionData[typeKey] ||= { name: type.name, carryover: 0, days: {} };

    if (!dataObj.days) {
        dataObj.days = {};
    }
    if (!dataObj.days[day]) {
        dataObj.days[day] = {};
    }

    dataObj.days[day][field] = value;
    markSyncUpdated(dataObj.days[day]);

    // Recalculate remaining balances for this section (for current month visualization)
    recalculateSliverSection(section);

    // Save to local storage immediately for fast local reflection
    safeLocalStorageSetItem(SLIVER_STORAGE_KEY, JSON.stringify(sliverAllData));
                scheduleDailyBackupRefresh();
    triggerHistorySave();
    if (sliverDataSync) sliverDataSync.save(sliverAllData);

    // Show save status immediately
    const statusEl = document.getElementById('saveStatusSliver');
    if (statusEl) {
        statusEl.textContent = '✓ 保存しました';
        statusEl.style.color = 'var(--accent)';
        setTimeout(() => { statusEl.textContent = ''; }, 2000);
    }

    // Debounce propagation and Firebase save to prevent UI freeze
    sliverPendingSaveContext = { year: sliverCurrentYear, month: sliverCurrentMonth };
    clearTimeout(window.sliverSaveTimer);
    window.sliverSaveTimer = setTimeout(flushSliverPendingSave, 500);
}

function flushSliverPendingSave() {
    const context = sliverPendingSaveContext;
    if (!context) return;

    clearTimeout(window.sliverSaveTimer);
    window.sliverSaveTimer = null;
    sliverPendingSaveContext = null;
    propagateSliverCarryover(context.year, context.month);
    saveSliverData();
    if (sliverDataSync) sliverDataSync.flush();
}

function recalculateSliver() {
    recalculateSliverSection('p');
    recalculateSliverSection('m');
}

function recalculateSliverSection(section) {
    const key = `${sliverCurrentYear}-${sliverCurrentMonth}`;
    const data = sliverAllData[key];
    if (!data || !data[section]) return;

    const typesDef = section === 'p' ? SLIVER_P_TYPES : SLIVER_M_TYPES;
    const daysInMonth = new Date(sliverCurrentYear, sliverCurrentMonth, 0).getDate();

    const totalsObj = {};

    typesDef.forEach(t => {
        const typeData = data[section][t.key];
        if (!typeData) return;

        let balance = typeData.carryover || 0;
        let totalIn = 0, totalMorn = 0, totalEve = 0;

        for (let d = 1; d <= daysInMonth; d++) {
            const dData = (typeData.days && typeData.days[d]) || {};
            const incoming = parseInt(dData.incoming) || 0;
            const morning = parseInt(dData.morning) || 0;
            const evening = parseInt(dData.evening) || 0;

            totalIn += incoming;
            totalMorn += morning;
            totalEve += evening;

            balance = balance + incoming - morning - evening;

            const remEl = document.getElementById(`sliver-rem-${section}-${t.key}-${d}`);
            if (remEl) {
                remEl.textContent = balance;
                if (balance <= 5) {
                    remEl.classList.add('low-stock');
                } else {
                    remEl.classList.remove('low-stock');
                }
            }
        }
        totalsObj[t.key] = { incoming: totalIn, morning: totalMorn, evening: totalEve, finalRem: balance };
    });

    const tfoot = document.getElementById(`sliverFoot${section.toUpperCase()}`);
    if (tfoot) {
        let footHtml = '<tr style="background: var(--bg-main); border-top: 2px solid var(--border);">';
        footHtml += '<td class="sliver-date-col" style="font-weight:700; padding:0.75rem; white-space:nowrap;">残数</td>';
        typesDef.forEach((t) => {
            const sum = totalsObj[t.key] || { incoming: 0, morning: 0, evening: 0, finalRem: 0 };
            footHtml += `<td style="font-weight:700">${sum.incoming || ''}</td>`;
            footHtml += `<td style="font-weight:700">${sum.morning || ''}</td>`;
            footHtml += `<td style="font-weight:700">${sum.evening || ''}</td>`;
            footHtml += `<td style="font-weight:800; color:var(--primary)">${sum.finalRem}</td>`;
        });
        footHtml += '</tr>';
        tfoot.innerHTML = footHtml;
    }
}

function propagateSliverCarryover(year, month) {
    let currentYear = year;
    let currentMonth = month;

    for (let i = 0; i < 24; i++) {
        const currentKey = `${currentYear}-${currentMonth}`;
        const currentData = sliverAllData[currentKey];
        if (!currentData) break;

        const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
        const nextYear = currentMonth === 12 ? currentYear + 1 : currentYear;
        const nextKey = `${nextYear}-${nextMonth}`;

        const nextData = sliverAllData[nextKey];
        if (!nextData) break;

        let changed = false;
        ['p', 'm'].forEach(section => {
            const typesDef = section === 'p' ? SLIVER_P_TYPES : SLIVER_M_TYPES;
            typesDef.forEach(t => {
                const currentType = currentData[section]?.[t.key];
                if (!currentType) return;

                const endBal = calculateSliverEndBalance(currentType, currentYear, currentMonth);
                const nextType = nextData[section]?.[t.key];
                if (nextType && nextType.carryover !== endBal) {
                    nextType.carryover = endBal;
                    changed = true;
                } else if (!nextType && endBal !== 0) {
                    const nextSection = nextData[section] ||= {};
                    nextSection[t.key] = { name: t.name, carryover: endBal, days: {} };
                    changed = true;
                }
            });
        });

        if (!changed) break;
        currentYear = nextYear;
        currentMonth = nextMonth;
    }

    safeLocalStorageSetItem(SLIVER_STORAGE_KEY, JSON.stringify(sliverAllData));
                scheduleDailyBackupRefresh();
    triggerHistorySave();
}

// Expose sliver functions to global scope
window.updateSliverCell = updateSliverCell;

// ==========================================
// ========== Hanapon Management ============
// ==========================================

const HANAPON_STORAGE_KEY = 'hanaponInventoryData';
const HANAPON_DB_PATH = `${SECRET_KEY}/${isProduction ? 'hanapon_inventory' : 'hanapon_inventory_dev'}`;

// Hanapon types definition
const HANAPON_MAIN_TYPES = [
    { key: 'small', name: '鼻ぽん小', hasCurerise: true, pcsPerCase: 40000 },
    { key: 'large', name: '鼻ぽん大', hasCurerise: true, pcsPerCase: 28000 }
];

const HANAPON_ANAAKI_TYPES = [
    { key: 'anaaki_s', name: '穴あき小さめ', hasCurerise: false, pcsPerCase: 30000 },
    { key: 'anaaki_n', name: '穴あき ふつう', hasCurerise: false, pcsPerCase: 17000 }
];

let hanaponAllData = {};
let hanaponLastEditTime = 0;
let hanaponPendingSaveContext = null;
let hanaponCurrentYear = new Date().getFullYear();
let hanaponCurrentMonth = new Date().getMonth() + 1;
let isFirstHanaponLoad = true;

// Extracted from Excel
const HANAPON_INITIAL_DATA = {
  "2026-1": {
    "small": {
      "name": "鼻ぽん小",
      "carryover": 47,
      "days": {
        "8": { "production": 1, "curerise": 0, "naishoku": 5 },
        "9": { "production": 3, "curerise": 0, "naishoku": 0 },
        "10": { "production": 3, "curerise": 0, "naishoku": 0 },
        "11": { "production": 2, "curerise": 0, "naishoku": 0 },
        "15": { "production": 3, "curerise": 0, "naishoku": 0 },
        "16": { "production": 1, "curerise": 0, "naishoku": 0 },
        "17": { "production": 2, "curerise": 0, "naishoku": 0 },
        "18": { "production": 0, "curerise": 0, "naishoku": 3 },
        "31": { "production": 0, "curerise": 0, "naishoku": 3 }
      }
    },
    "large": {
      "name": "鼻ぽん大",
      "carryover": 63,
      "days": {
        "8": { "production": 0, "curerise": 0, "naishoku": 2 },
        "15": { "production": 0, "curerise": 0, "naishoku": 6 },
        "18": { "production": 1, "curerise": 0, "naishoku": 2 },
        "21": { "production": 2, "curerise": 0, "naishoku": 0 },
        "22": { "production": 1, "curerise": 0, "naishoku": 0 },
        "23": { "production": 2, "curerise": 0, "naishoku": 0 },
        "24": { "production": 3, "curerise": 0, "naishoku": 0 },
        "25": { "production": 1, "curerise": 0, "naishoku": 0 },
        "28": { "production": 2, "curerise": 0, "naishoku": 0 },
        "29": { "production": 1, "curerise": 0, "naishoku": 0 },
        "30": { "production": 2, "curerise": 0, "naishoku": 1 },
        "31": { "production": 2, "curerise": 0, "naishoku": 4 }
      }
    },
    "anaaki_s": {
      "name": "穴あき小さめ",
      "carryover": 0,
      "days": {
        "25": { "production": 1, "naishoku": 1 },
        "29": { "production": 1, "naishoku": 1 },
        "31": { "production": 1, "naishoku": 1 }
      }
    },
    "anaaki_n": {
      "name": "穴あき ふつう",
      "carryover": 0,
      "days": {}
    }
  },
  "2026-2": {
    "small": {
      "name": "鼻ぽん小",
      "carryover": 51,
      "days": {
        "5": { "production": 0, "curerise": 0, "naishoku": 3 },
        "9": { "production": 0, "curerise": 0, "naishoku": 4 },
        "12": { "production": 1, "curerise": 0, "naishoku": 0 },
        "13": { "production": 1, "curerise": 0, "naishoku": 7 },
        "16": { "production": 2, "curerise": 0, "naishoku": 0 },
        "17": { "production": 1, "curerise": 0, "naishoku": 0 },
        "18": { "production": 2, "curerise": 0, "naishoku": 0 },
        "19": { "production": 2, "curerise": 0, "naishoku": 2 },
        "20": { "production": 2, "curerise": 0, "naishoku": 0 },
        "24": { "production": 2, "curerise": 0, "naishoku": 0 },
        "25": { "production": 2, "curerise": 10, "naishoku": 0 },
        "26": { "production": 2, "curerise": 0, "naishoku": 0 },
        "27": { "production": 2, "curerise": 0, "naishoku": 0 }
      }
    },
    "large": {
      "name": "鼻ぽん大",
      "carryover": 67,
      "days": {
        "2": { "production": 2, "curerise": 0, "naishoku": 0 },
        "3": { "production": 2, "curerise": 0, "naishoku": 0 },
        "4": { "production": 2, "curerise": 0, "naishoku": 0 },
        "5": { "production": 1, "curerise": 0, "naishoku": 3 },
        "6": { "production": 2, "curerise": 0, "naishoku": 0 },
        "9": { "production": 2, "curerise": 0, "naishoku": 0 },
        "10": { "production": 2, "curerise": 0, "naishoku": 0 },
        "13": { "production": 0, "curerise": 0, "naishoku": 1 },
        "19": { "production": 0, "curerise": 0, "naishoku": 2 },
        "25": { "production": 0, "curerise": 10, "naishoku": 0 }
      }
    },
    "anaaki_s": {
      "name": "穴あき小さめ",
      "carryover": 0,
      "days": {
        "2": { "production": 1, "naishoku": 1 },
        "5": { "production": 1, "naishoku": 1 },
        "9": { "production": 1, "naishoku": 1 },
        "10": { "production": 1, "naishoku": 1 },
        "13": { "production": 1, "naishoku": 1 },
        "17": { "production": 1, "naishoku": 1 },
        "19": { "production": 1, "naishoku": 1 },
        "24": { "production": 1, "naishoku": 1 },
        "26": { "production": 1, "naishoku": 1 },
        "27": { "production": 1, "naishoku": 1 }
      }
    },
    "anaaki_n": {
      "name": "穴あき ふつう",
      "carryover": 0,
      "days": {
        "2": { "production": 1, "naishoku": 1 },
        "3": { "production": 1, "naishoku": 1 },
        "5": { "production": 1, "naishoku": 1 },
        "9": { "production": 1, "naishoku": 1 },
        "10": { "production": 1, "naishoku": 1 },
        "13": { "production": 1, "naishoku": 1 },
        "16": { "production": 1, "naishoku": 1 },
        "17": { "production": 1, "naishoku": 1 },
        "19": { "production": 1, "naishoku": 1 },
        "20": { "production": 1, "naishoku": 1 },
        "24": { "production": 1, "naishoku": 1 },
        "25": { "production": 1, "naishoku": 1 },
        "26": { "production": 1, "naishoku": 1 }
      }
    }
  },
  "2026-3": {
    "small": {
      "name": "鼻ぽん小",
      "carryover": 44,
      "days": {
        "2": { "production": 3, "curerise": 0, "naishoku": 2 },
        "3": { "production": 2, "curerise": 0, "naishoku": 0 },
        "4": { "production": 2, "curerise": 0, "naishoku": 0 },
        "5": { "production": 1, "curerise": 0, "naishoku": 4 },
        "6": { "production": 2, "curerise": 0, "naishoku": 0 },
        "9": { "production": 2, "curerise": 0, "naishoku": 0 },
        "10": { "production": 2, "curerise": 0, "naishoku": 5 },
        "11": { "production": 2, "curerise": 0, "naishoku": 0 },
        "12": { "production": 1, "curerise": 0, "naishoku": 0 },
        "13": { "production": 0, "curerise": 0, "naishoku": 6 }
      }
    },
    "large": {
      "name": "鼻ぽん大",
      "carryover": 64,
      "days": {
        "2": { "production": 0, "curerise": 0, "naishoku": 3 },
        "5": { "production": 0, "curerise": 0, "naishoku": 1 },
        "10": { "production": 0, "curerise": 0, "naishoku": 1 },
        "13": { "production": 0, "curerise": 0, "naishoku": 3 }
      }
    },
    "anaaki_s": {
      "name": "穴あき小さめ",
      "carryover": 0,
      "days": {
        "4": { "production": 1, "naishoku": 1 },
        "5": { "production": 1, "naishoku": 1 },
        "9": { "production": 1, "naishoku": 1 }
      }
    },
    "anaaki_n": {
      "name": "穴あき ふつう",
      "carryover": 0,
      "days": {
        "2": { "production": 1, "naishoku": 1 },
        "3": { "production": 1, "naishoku": 1 },
        "4": { "production": 1, "naishoku": 1 },
        "6": { "production": 1, "naishoku": 1 },
        "9": { "production": 1, "naishoku": 1 },
        "10": { "production": 1, "naishoku": 1 },
        "12": { "production": 1, "naishoku": 0 }
      }
    }
  }
};

function initHanapon() {
    // Load from localStorage or use initial data
    const stored = safeLocalStorageGetItem(HANAPON_STORAGE_KEY);
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            hanaponAllData = parsed && typeof parsed === 'object' && !Array.isArray(parsed)
                ? parsed
                : JSON.parse(JSON.stringify(HANAPON_INITIAL_DATA));
        } catch (e) {
            hanaponAllData = JSON.parse(JSON.stringify(HANAPON_INITIAL_DATA));
        }
    } else {
        hanaponAllData = JSON.parse(JSON.stringify(HANAPON_INITIAL_DATA));
        safeLocalStorageSetItem(HANAPON_STORAGE_KEY, JSON.stringify(hanaponAllData));
                scheduleDailyBackupRefresh();
    }

    // Ensure current month exists
    ensureHanaponMonth(hanaponCurrentYear, hanaponCurrentMonth, false);

    // Setup month selector
    setupHanaponMonthSelector();

    if (database && window.SharedSync && !hanaponDataSync) {
        hanaponDataSync = SharedSync.createPathSync({
            database,
            path: HANAPON_DB_PATH,
            viewSelector: '#hanapon-view-container',
            emptyValue: {},
            pendingStorageKey: HANAPON_STORAGE_KEY + '_pending_sync',
            serverSnapshotStorageKey: HANAPON_STORAGE_KEY + '_server_snapshot',
            getLocal: () => hanaponAllData,
            setLocal: value => {
                hanaponAllData = value;
                safeLocalStorageSetItem(HANAPON_STORAGE_KEY, JSON.stringify(hanaponAllData));
                scheduleDailyBackupRefresh();
            },
            onRemote: (value, meta) => {
                ensureHanaponMonth(hanaponCurrentYear, hanaponCurrentMonth, true);
                if (SharedSync.canRenderView('#hanapon-view-container', meta)
                    && hanaponViewContainer.style.display === 'block') renderHanapon();
            }
        });
    }
}

function ensureHanaponMonth(year, month, shouldSave = true) {
    const key = `${year}-${month}`;
    if (!hanaponAllData[key]) {
        // Calculate carryover from previous month
        const prevMonth = month === 1 ? 12 : month - 1;
        const prevYear = month === 1 ? year - 1 : year;
        const prevKey = `${prevYear}-${prevMonth}`;
        const prevData = hanaponAllData[prevKey];

        const newMonth = {};
        const allTypes = [...HANAPON_MAIN_TYPES, ...HANAPON_ANAAKI_TYPES];

        allTypes.forEach(t => {
            let carry = 0;
            if (prevData && prevData[t.key]) {
                carry = calculateHanaponEndBalance(prevData[t.key], prevYear, prevMonth);
            }
            newMonth[t.key] = {
                name: t.name,
                carryover: carry,
                days: {}
            };
        });

        hanaponAllData[key] = newMonth;
        if (shouldSave) saveHanaponData(false); // 自動作成時は履歴を作動させない
    }
}

function calculateHanaponEndBalance(typeData, year, month) {
    let balance = typeData.carryover || 0;
    const daysInMonth = new Date(year, month, 0).getDate();
    for (let d = 1; d <= daysInMonth; d++) {
        const dData = (typeData.days && typeData.days[d]) || {};
        balance = balance + (dData.production || 0) - (dData.curerise || 0) - (dData.naishoku || 0);
    }
    return balance;
}

function setupHanaponMonthSelector() {
    const yearSelect = document.getElementById('yearSelectHanapon');
    const monthSelect = document.getElementById('monthSelectHanapon');
    const prevBtn = document.getElementById('prevMonthHanapon');
    const nextBtn = document.getElementById('nextMonthHanapon');

    if (!yearSelect || !monthSelect) return;

    yearSelect.innerHTML = '';
    for (let y = 2025; y <= 2100; y++) {
        const opt = document.createElement('option');
        opt.value = y;
        opt.textContent = y;
        if (y === hanaponCurrentYear) opt.selected = true;
        yearSelect.appendChild(opt);
    }

    monthSelect.innerHTML = '';
    for (let m = 1; m <= 12; m++) {
        const opt = document.createElement('option');
        opt.value = m;
        opt.textContent = m;
        if (m === hanaponCurrentMonth) opt.selected = true;
        monthSelect.appendChild(opt);
    }

    yearSelect.addEventListener('change', () => {
        hanaponCurrentYear = parseInt(yearSelect.value);
        ensureHanaponMonth(hanaponCurrentYear, hanaponCurrentMonth);
        renderHanapon();
    });

    monthSelect.addEventListener('change', () => {
        hanaponCurrentMonth = parseInt(monthSelect.value);
        ensureHanaponMonth(hanaponCurrentYear, hanaponCurrentMonth);
        renderHanapon();
    });

    prevBtn?.addEventListener('click', () => {
        hanaponCurrentMonth--;
        if (hanaponCurrentMonth < 1) { hanaponCurrentMonth = 12; hanaponCurrentYear--; }
        yearSelect.value = hanaponCurrentYear;
        monthSelect.value = hanaponCurrentMonth;
        ensureHanaponMonth(hanaponCurrentYear, hanaponCurrentMonth);
        renderHanapon();
    });

    nextBtn?.addEventListener('click', () => {
        hanaponCurrentMonth++;
        if (hanaponCurrentMonth > 12) { hanaponCurrentMonth = 1; hanaponCurrentYear++; }
        yearSelect.value = hanaponCurrentYear;
        monthSelect.value = hanaponCurrentMonth;
        ensureHanaponMonth(hanaponCurrentYear, hanaponCurrentMonth);
        renderHanapon();
    });
}

function saveHanaponData(triggerHistory = true) {
    if (!canWriteAppData()) return false;

    try {
        safeLocalStorageSetItem(HANAPON_STORAGE_KEY, JSON.stringify(hanaponAllData));
                scheduleDailyBackupRefresh();
        if (triggerHistory) triggerHistorySave();
    } catch (e) {
        console.error('Hanapon localStorage save failed:', e);
    }

    if (database) {
        // 空データ保護
        if (Object.keys(hanaponAllData).length === 0) {
            console.warn('BLOCKED: Attempted to save empty hanaponAllData to Firebase');
            return;
        }
        if (hanaponDataSync) hanaponDataSync.save(hanaponAllData, { automatic: !triggerHistory });
    }
}

function renderHanapon() {
    const key = `${hanaponCurrentYear}-${hanaponCurrentMonth}`;
    const data = hanaponAllData[key];
    if (!data) return;

    renderHanaponSection('Main', data, HANAPON_MAIN_TYPES);
    renderHanaponSection('Anaaki', data, HANAPON_ANAAKI_TYPES);
}

function renderHanaponSection(sectionId, monthData, typesDef) {
    const thead = document.getElementById(`hanaponHead${sectionId}`);
    const tbody = document.getElementById(`hanaponBody${sectionId}`);
    const tfoot = document.getElementById(`hanaponFoot${sectionId}`);
    if (!thead || !tbody || !tfoot) return;

    const daysInMonth = new Date(hanaponCurrentYear, hanaponCurrentMonth, 0).getDate();
    const today = new Date().toLocaleDateString('sv-SE');

    // Build header
    let headerMain = '<tr><th rowspan="2" class="sliver-date-col" style="min-width: 80px;">日付</th>';
    let headerSub = '<tr>';

    typesDef.forEach((t, i) => {
        let colSpan = t.hasCurerise ? 5 : 4;
        if (window.matchMedia('(max-width: 600px)').matches) {
            colSpan -= 1; // Subtract 1 for hidden individual column on mobile
        }
        headerMain += `<th colspan="${colSpan}" class="sliver-group-${i === 0 ? 0 : 3}">${t.name}</th>`;
        headerSub += `<th class="sliver-sub-${i === 0 ? 0 : 3}">製造</th>`;
        if (t.hasCurerise) headerSub += `<th class="sliver-sub-${i === 0 ? 0 : 3}">キューライズ</th>`;
        headerSub += `<th class="sliver-sub-${i === 0 ? 0 : 3}">内職</th>`;
        headerSub += `<th class="sliver-sub-${i === 0 ? 0 : 3}"><span class="cases-text-desktop">残数(ケース)</span><span class="cases-text-mobile">残数</span></th>`;
        headerSub += `<th class="hanapon-individual-col sliver-sub-${i === 0 ? 0 : 3}" style="background-color: #e5f1e3; color: #1f2937; white-space: nowrap;">残(個数)</th>`;
    });

    headerMain += '</tr>';
    headerSub += '</tr>';
    thead.innerHTML = headerMain + headerSub;

    // Build carryover row
    let carryHtml = `<tr style="background: rgba(var(--primary-rgb), 0.03);"><td class="sliver-date-col" style="font-weight:700; padding:0.5rem; white-space:nowrap; border: 1px solid var(--border);">
        <span class="carryover-text-desktop">前月繰越</span>
        <span class="carryover-text-mobile">繰越</span>
    </td>`;
    typesDef.forEach((t, i) => {
        const carry = (monthData[t.key] && monthData[t.key].carryover) || 0;
        carryHtml += `<td colspan="${t.hasCurerise ? 3 : 2}"></td>`;
        carryHtml += `<td class="sliver-remaining" style="font-weight:800; color:var(--primary);">${carry}</td>`;
        carryHtml += `<td class="hanapon-individual-col sliver-remaining" style="font-family: monospace;">${(carry * t.pcsPerCase).toLocaleString()}</td>`;
    });
    carryHtml += '</tr>';

    // Build daily rows
    let rowsHtml = carryHtml;
    const balances = {};
    typesDef.forEach(t => {
        balances[t.key] = (monthData[t.key] && monthData[t.key].carryover) || 0;
    });

    for (let d = 1; d <= daysInMonth; d++) {
        const dateObj = new Date(hanaponCurrentYear, hanaponCurrentMonth - 1, d);
        const dayOfWeek = dateObj.getDay();
        const dayName = ['日', '月', '火', '水', '木', '金', '土'][dayOfWeek];
        const dateStr = `${hanaponCurrentYear}-${String(hanaponCurrentMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const isToday = dateStr === today;
        const isSunday = dayOfWeek === 0;
        const isSaturday = dayOfWeek === 6;
        const isHoliday = isJapaneseHoliday(dateStr);

        let rowClass = '';
        if (isToday) rowClass = 'sliver-row-today';
        else if (isSunday) rowClass = 'sliver-row-sunday';
        else if (isSaturday) rowClass = 'sliver-row-saturday';
        else if (isHoliday) rowClass = 'sliver-row-holiday';

        let dateLabel = `${hanaponCurrentMonth}/${d}(${dayName})`;
        rowsHtml += `<tr class="${rowClass}">`;
        rowsHtml += `<td class="sliver-date-col">
            <div class="date-desktop">${dateLabel}</div>
            <div class="date-mobile">
                <div class="date-num">${d}</div>
                <div class="day-name">${dayName}</div>
            </div>
        </td>`;

        typesDef.forEach((t) => {
            const dData = (monthData[t.key] && monthData[t.key].days && monthData[t.key].days[d]) || {};
            const production = dData.production == null ? '' : dData.production;
            const curerise = dData.curerise == null ? '' : dData.curerise;
            const naishoku = dData.naishoku == null ? '' : dData.naishoku;

            const pVal = parseInt(production) || 0;
            const cVal = parseInt(curerise) || 0;
            const nVal = parseInt(naishoku) || 0;

            balances[t.key] = balances[t.key] + pVal - cVal - nVal;
            const rem = balances[t.key];

            // 製造
            rowsHtml += `<td><input type="number" class="sliver-input hanapon-input" value="${production}" 
                data-type="${t.key}" data-day="${d}" data-field="production"
                oninput="updateHanaponCell(this)" onblur="flushHanaponPendingSave()" onfocus="this.select()"></td>`;
            
            // キューライズ (optional)
            if (t.hasCurerise) {
                rowsHtml += `<td><input type="number" class="sliver-input hanapon-input" value="${curerise}" 
                    data-type="${t.key}" data-day="${d}" data-field="curerise"
                    oninput="updateHanaponCell(this)" onblur="flushHanaponPendingSave()" onfocus="this.select()"></td>`;
            }
            
            // 内職
            rowsHtml += `<td><input type="number" class="sliver-input hanapon-input" value="${naishoku}" 
                data-type="${t.key}" data-day="${d}" data-field="naishoku"
                oninput="updateHanaponCell(this)" onblur="flushHanaponPendingSave()" onfocus="this.select()"></td>`;
            
            // 残数(ケース)
            const lowClass = rem <= 5 ? ' low-stock' : '';
            rowsHtml += `<td class="sliver-remaining${lowClass}" id="hanapon-rem-${t.key}-${d}">${rem}</td>`;

            // 残数(個数)
            rowsHtml += `<td class="hanapon-individual-col sliver-remaining" style="font-family: monospace;" id="hanapon-rem-pcs-${t.key}-${d}">${(rem * t.pcsPerCase).toLocaleString()}</td>`;
        });

        rowsHtml += '</tr>';
    }

    tbody.innerHTML = rowsHtml;

    // Footer - monthly totals and Monthly Production
    let footHtml = '<tr style="background: var(--bg-main); border-top: 2px solid var(--border);">';
    footHtml += '<td class="sliver-date-col" style="font-weight:700; padding:0.75rem; white-space:nowrap;">合計 / 残</td>';

    const totalsObj = {};

    typesDef.forEach((t) => {
        let totalProd = 0, totalCure = 0, totalNaishoku = 0;
        for (let d = 1; d <= daysInMonth; d++) {
            const dData = (monthData[t.key] && monthData[t.key].days && monthData[t.key].days[d]) || {};
            totalProd += parseInt(dData.production) || 0;
            totalCure += parseInt(dData.curerise) || 0;
            totalNaishoku += parseInt(dData.naishoku) || 0;
        }
        totalsObj[t.key] = { prod: totalProd };

        const finalRem = balances[t.key];
        
        footHtml += `<td style="font-weight:700">${totalProd || ''}</td>`;
        if (t.hasCurerise) footHtml += `<td style="font-weight:700">${totalCure || ''}</td>`;
        footHtml += `<td style="font-weight:700">${totalNaishoku || ''}</td>`;
        footHtml += `<td style="font-weight:800; color:var(--primary)">${finalRem}</td>`;
        footHtml += `<td class="hanapon-individual-col" style="font-weight:800; font-family: monospace;">${(finalRem * t.pcsPerCase).toLocaleString()}</td>`;
    });

    footHtml += '</tr>';

    // Footer - Monthly Production (Pieces)
    let prodFootHtml = '<tr class="hanapon-individual-col" style="background: rgba(var(--primary-rgb), 0.05);">';
    prodFootHtml += '<td class="sliver-date-col" style="font-weight:700; padding:0.75rem; white-space:nowrap; text-align: left;" colspan="1">月製造数</td>';

    typesDef.forEach((t) => {
        const prod = totalsObj[t.key].prod;
        const totalPcs = prod * t.pcsPerCase;
        let skipSpan = t.hasCurerise ? 4 : 3;
        if (window.matchMedia('(max-width: 600px)').matches) skipSpan -= 1;
        prodFootHtml += `<td colspan="${skipSpan}"></td>`;
        prodFootHtml += `<td class="hanapon-individual-col" style="font-weight:800; color: #0284c7; font-family: monospace; white-space: nowrap;">${totalPcs.toLocaleString()}</td>`;
    });
    prodFootHtml += '</tr>';

    tfoot.innerHTML = footHtml + prodFootHtml;
}

function updateHanaponCell(input) {
    hanaponLastEditTime = Date.now();
    const typeKey = input.dataset.type;
    const day = input.dataset.day;
    const field = input.dataset.field;
    let value = input.value.trim();
    value = value === '' ? '' : parseInt(value, 10);
    if (value !== '' && isNaN(value)) return;

    const key = `${hanaponCurrentYear}-${hanaponCurrentMonth}`;
    if (!hanaponAllData[key] || !hanaponAllData[key][typeKey]) return;

    const dataObj = hanaponAllData[key][typeKey];

    if (!dataObj.days) {
        dataObj.days = {};
    }
    if (!dataObj.days[day]) {
        dataObj.days[day] = {};
    }

    dataObj.days[day][field] = value;
    markSyncUpdated(dataObj.days[day]);

    recalculateHanapon();
    
    // Save to local storage immediately for fast local reflection
    safeLocalStorageSetItem(HANAPON_STORAGE_KEY, JSON.stringify(hanaponAllData));
                scheduleDailyBackupRefresh();
    triggerHistorySave();
    if (hanaponDataSync) hanaponDataSync.save(hanaponAllData);

    // Show save status
    const statusEl = document.getElementById('saveStatusHanapon');
    if (statusEl) {
        statusEl.textContent = '✓ 保存しました';
        statusEl.style.color = 'var(--accent)';
        setTimeout(() => { statusEl.textContent = ''; }, 2000);
    }

    // Debounce propagation and Firebase save to prevent UI freeze
    hanaponPendingSaveContext = { year: hanaponCurrentYear, month: hanaponCurrentMonth };
    clearTimeout(window.hanaponSaveTimer);
    window.hanaponSaveTimer = setTimeout(flushHanaponPendingSave, 500);
}

function flushHanaponPendingSave() {
    const context = hanaponPendingSaveContext;
    if (!context) return;

    clearTimeout(window.hanaponSaveTimer);
    window.hanaponSaveTimer = null;
    hanaponPendingSaveContext = null;
    propagateHanaponCarryover(context.year, context.month);
    saveHanaponData();
    if (hanaponDataSync) hanaponDataSync.flush();
}

function recalculateHanapon() {
    recalculateHanaponSection('Main', HANAPON_MAIN_TYPES);
    recalculateHanaponSection('Anaaki', HANAPON_ANAAKI_TYPES);
}

function recalculateHanaponSection(sectionId, typesDef) {
    const key = `${hanaponCurrentYear}-${hanaponCurrentMonth}`;
    const data = hanaponAllData[key];
    if (!data) return;

    const daysInMonth = new Date(hanaponCurrentYear, hanaponCurrentMonth, 0).getDate();
    const totalsObj = {};

    typesDef.forEach(t => {
        const typeData = data[t.key];
        if (!typeData) return;

        let balance = typeData.carryover || 0;
        let totalProd = 0, totalCure = 0, totalNaishoku = 0;

        for (let d = 1; d <= daysInMonth; d++) {
            const dData = (typeData.days && typeData.days[d]) || {};
            const prod = parseInt(dData.production) || 0;
            const cure = parseInt(dData.curerise) || 0;
            const nai = parseInt(dData.naishoku) || 0;

            totalProd += prod;
            totalCure += cure;
            totalNaishoku += nai;

            balance = balance + prod - cure - nai;

            const remEl = document.getElementById(`hanapon-rem-${t.key}-${d}`);
            const remPcsEl = document.getElementById(`hanapon-rem-pcs-${t.key}-${d}`);
            if (remEl) {
                remEl.textContent = balance;
                if (balance <= 5) {
                    remEl.classList.add('low-stock');
                } else {
                    remEl.classList.remove('low-stock');
                }
            }
            if (remPcsEl) {
                remPcsEl.textContent = (balance * t.pcsPerCase).toLocaleString();
            }
        }
        totalsObj[t.key] = { prod: totalProd, cure: totalCure, naishoku: totalNaishoku, finalRem: balance };
    });

    const tfoot = document.getElementById(`hanaponFoot${sectionId}`);
    if (tfoot) {
        let footHtml = '<tr style="background: var(--bg-main); border-top: 2px solid var(--border);">';
        footHtml += '<td class="sliver-date-col" style="font-weight:700; padding:0.75rem; white-space:nowrap;">合計 / 残</td>';

        typesDef.forEach((t) => {
            const sum = totalsObj[t.key] || { prod: 0, cure: 0, naishoku: 0, finalRem: 0 };
            footHtml += `<td style="font-weight:700">${sum.prod || ''}</td>`;
            if (t.hasCurerise) footHtml += `<td style="font-weight:700">${sum.cure || ''}</td>`;
            footHtml += `<td style="font-weight:700">${sum.naishoku || ''}</td>`;
            footHtml += `<td style="font-weight:800; color:var(--primary)">${sum.finalRem}</td>`;
            footHtml += `<td class="hanapon-individual-col" style="font-weight:800; font-family: monospace;">${(sum.finalRem * t.pcsPerCase).toLocaleString()}</td>`;
        });
        footHtml += '</tr>';

        let prodFootHtml = '<tr class="hanapon-individual-col" style="background: rgba(var(--primary-rgb), 0.05);">';
        prodFootHtml += '<td class="sliver-date-col" style="font-weight:700; padding:0.75rem; white-space:nowrap; text-align: left;" colspan="1">月製造数</td>';
        typesDef.forEach((t) => {
            const sum = totalsObj[t.key] || { prod: 0 };
            const totalPcs = sum.prod * t.pcsPerCase;
            let skipSpan = t.hasCurerise ? 4 : 3;
            if (window.matchMedia('(max-width: 600px)').matches) skipSpan -= 1;
            prodFootHtml += `<td colspan="${skipSpan}"></td>`;
            prodFootHtml += `<td class="hanapon-individual-col" style="font-weight:800; color: #0284c7; font-family: monospace; white-space: nowrap;">${totalPcs.toLocaleString()}</td>`;
        });
        prodFootHtml += '</tr>';

        tfoot.innerHTML = footHtml + prodFootHtml;
    }
}

function propagateHanaponCarryover(year, month) {
    let currentYear = year;
    let currentMonth = month;

    for (let i = 0; i < 24; i++) {
        const currentKey = `${currentYear}-${currentMonth}`;
        const currentData = hanaponAllData[currentKey];
        if (!currentData) break;

        const nextMonth = currentMonth === 12 ? 1 : currentMonth + 1;
        const nextYear = currentMonth === 12 ? currentYear + 1 : currentYear;
        const nextKey = `${nextYear}-${nextMonth}`;

        if (!hanaponAllData[nextKey]) break;

        let changed = false;
        const allTypes = [...HANAPON_MAIN_TYPES, ...HANAPON_ANAAKI_TYPES];
        
        allTypes.forEach(t => {
            if (currentData[t.key]) {
                const endBal = calculateHanaponEndBalance(currentData[t.key], currentYear, currentMonth);
                if (hanaponAllData[nextKey][t.key]) {
                    if (hanaponAllData[nextKey][t.key].carryover !== endBal) {
                        hanaponAllData[nextKey][t.key].carryover = endBal;
                        changed = true;
                    }
                }
            }
        });

        if (!changed) break;
        currentYear = nextYear;
        currentMonth = nextMonth;
    }

    safeLocalStorageSetItem(HANAPON_STORAGE_KEY, JSON.stringify(hanaponAllData));
                scheduleDailyBackupRefresh();
    triggerHistorySave();
}

// Expose hanapon functions to global scope
window.updateHanaponCell = updateHanaponCell;

// ==========================================
// ====== Snow Sprint Inventory Logic =======
// ==========================================

const SNOWSPRINT_STORAGE_KEY = 'snowsprintInventoryData';
const SNOWSPRINT_DB_PATH = `${SECRET_KEY}/${isProduction ? 'snowsprint_inventory' : 'snowsprint_inventory_dev'}`;

let snowsprintAllData = {};
let snowsprintLastEditTime = 0;
let snowsprintSaveTimer = null;
let snowsprintPendingSaveContext = null;
let snowsprintCurrentYear = new Date().getFullYear();
let snowsprintCurrentMonth = new Date().getMonth() + 1;
let isFirstSnowsprintLoad = true;
let snowsprintActiveProduct = 0;
let snowsprintActiveSize = 0;
let snowsprintConfigNeedsSync = false;
let snCommentCurrentCell = null;
let snCommentFocusTimer = null;
let snCommentListSignature = null;

const SNOWSPRINT_IWATSUKI_BAG_CONFIG = [{
    id: 'bag', title: '袋', bg: '#c084fc', color: '#4c1d95', items: [
        { id: 'bag', title: '袋', bg: '#f3e8ff' }
    ]
}];

const SNOWSPRINT_TAB_CONFIG = [
    {
        id: 'sn2', label: 'SNⅡ',
        sizes: [
            { id: 'small', label: '小', config: [{ id: 'small', title: '小', bg: '#bae6fd', color: '#0369a1', items: [
                { id: 'metal', title: '金具', bg: '#e0f2fe' },
                { id: 'inner_box', title: '中箱', bg: '#e0f2fe' },
                { id: 'outer_box', title: '外箱', bg: '#e0f2fe' }
            ]}], category: 'sn2' },
            { id: 'medium', label: '中', config: [{ id: 'medium', title: '中', bg: '#7dd3fc', color: '#0c4a6e', items: [
                { id: 'metal', title: '金具', bg: '#e0f2fe' },
                { id: 'inner_box', title: '中箱', bg: '#e0f2fe' },
                { id: 'outer_box', title: '外箱', bg: '#e0f2fe' }
            ]}], category: 'sn2' },
            { id: 'large', label: '大', config: [{ id: 'large', title: '大', bg: '#fcd34d', color: '#92400e', items: [
                { id: 'metal', title: '金具', bg: '#fef3c7' },
                { id: 'inner_box', title: '中箱', bg: '#fef3c7' },
                { id: 'outer_box', title: '外箱', bg: '#fef3c7' }
            ]}], category: 'sn2' },
            { id: 'extra_large', label: '特大', config: [{ id: 'extra_large', title: '特大', bg: '#fbbf24', color: '#b45309', items: [
                { id: 'metal', title: '金具', bg: '#fef3c7' },
                { id: 'inner_box', title: '中箱', bg: '#fef3c7' },
                { id: 'outer_box', title: '外箱', bg: '#fef3c7' }
            ]}], category: 'sn2' }
        ]
    },
    {
        id: 'iwatsuki', label: 'イワツキ',
        sizes: [
            { id: 's3_4', label: 'S3・4', config: [
                { id: 's3', title: 'S3', bg: '#e9d5ff', color: '#6b21a8', items: [
                    { id: 'metal', title: '金具', bg: '#f3e8ff' }
                ]},
                { id: 's4', title: 'S4', bg: '#d8b4fe', color: '#581c87', items: [
                    { id: 'metal', title: '金具', bg: '#f3e8ff' }
                ]},
                { id: 's3_4', title: 'S3・S4', bg: '#c084fc', color: '#4c1d95', items: [
                    { id: 'inner_box', title: '中箱', bg: '#f3e8ff' },
                    { id: 'outer_box', title: '外箱', bg: '#f3e8ff' }
                ]}
            ], category: 'iwatsuki' },
            { id: 's5', label: 'S5', config: [{ id: 's5', title: 'S5', bg: '#a855f7', color: '#3b0764', items: [
                { id: 'metal', title: '金具', bg: '#f3e8ff' },
                { id: 'inner_box', title: '中箱', bg: '#f3e8ff' },
                { id: 'outer_box', title: '外箱', bg: '#f3e8ff' }
            ]}], category: 'iwatsuki' },
            { id: 'bag', label: '袋', config: SNOWSPRINT_IWATSUKI_BAG_CONFIG, category: 'iwatsuki' }
        ]
    },
    {
        id: 'us', label: 'US',
        sizes: [
            { id: 'us_small', label: '小', config: [{ id: 'small', title: 'US 小', bg: '#fbcfe8', color: '#be185d', items: [
                { id: 'metal', title: '金具', bg: '#fce7f3' }
            ]}], category: 'us' },
            { id: 'us_medium', label: '中', config: [{ id: 'medium', title: 'US 中', bg: '#f9a8d4', color: '#9d174d', items: [
                { id: 'metal', title: '金具', bg: '#fce7f3' }
            ]}], category: 'us' },
            { id: 'us_large', label: '大', config: [{ id: 'large', title: 'US 大', bg: '#f472b6', color: '#831843', items: [
                { id: 'metal', title: '金具', bg: '#fce7f3' }
            ]}], category: 'us' },
            { id: 'us_box', label: '箱', config: [{ id: 'box', title: 'US 箱', bg: '#fb7185', color: '#881337', items: [
                { id: 'box', title: '箱', bg: '#ffe4e6' }
            ]}], category: 'us' }
        ]
    },
    {
        id: 'urethane', label: 'ウレタン',
        sizes: [
            { id: 'ur_s_thick', label: '小厚', config: [{ id: 'small', title: '小 ウレタン厚', bg: '#0369a1', color: '#ffffff', items: [
                { id: 'urethane_thick', title: 'ウレタン', bg: '#e0f2fe' }
            ]}], category: 'us' },
            { id: 'ur_s_thin', label: '小薄', config: [{ id: 'small', title: '小 ウレタン薄', bg: '#0369a1', color: '#ffffff', items: [
                { id: 'urethane_thin', title: 'ウレタン', bg: '#e0f2fe' }
            ]}], category: 'us' },
            { id: 'ur_m_thick', label: '中厚', config: [{ id: 'medium', title: '中 ウレタン厚', bg: '#0369a1', color: '#ffffff', items: [
                { id: 'urethane_thick', title: 'ウレタン', bg: '#e0f2fe' }
            ]}], category: 'us' },
            { id: 'ur_m_thin', label: '中薄', config: [{ id: 'medium', title: '中 ウレタン薄', bg: '#0369a1', color: '#ffffff', items: [
                { id: 'urethane_thin', title: 'ウレタン', bg: '#e0f2fe' }
            ]}], category: 'us' },
            { id: 'ur_l_thick', label: '大厚', config: [{ id: 'large', title: '大 ウレタン厚', bg: '#0369a1', color: '#ffffff', items: [
                { id: 'urethane_thick', title: 'ウレタン', bg: '#e0f2fe' }
            ]}], category: 'us' },
            { id: 'ur_l_thin', label: '大薄', config: [{ id: 'large', title: '大 ウレタン薄', bg: '#0369a1', color: '#ffffff', items: [
                { id: 'urethane_thin', title: 'ウレタン', bg: '#e0f2fe' }
            ]}], category: 'us' }
        ]
    }
];

const SNOWSPRINT_INITIAL_DATA = {
  "2025-5": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 105,
          "days": {
            "14": {
              "usage": 65
            },
            "15": {
              "usage": 50
            },
            "29": {
              "arrival": 300,
              "usage": 10
            }
          }
        },
        "inner_box": {
          "carryover": 41,
          "days": {
            "16": {
              "usage": 5
            }
          }
        },
        "outer_box": {
          "carryover": 15,
          "days": {
            "16": {
              "usage": 2
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 377,
          "days": {
            "15": {
              "arrival": 50,
              "usage": 30
            }
          }
        },
        "inner_box": {
          "carryover": 30,
          "days": {
            "16": {
              "usage": 3
            }
          }
        },
        "outer_box": {
          "carryover": 8,
          "days": {
            "16": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 489,
          "days": {
            "15": {
              "usage": 200
            },
            "22": {
              "usage": 20
            }
          }
        }
      },
      "s4": {
        "metal": {
          "carryover": 268,
          "days": {
            "15": {
              "usage": 268
            },
            "29": {
              "arrival": 500,
              "usage": 280
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 51,
          "days": {
            "16": {
              "usage": 51
            },
            "22": {
              "arrival": 100,
              "usage": 4
            },
            "30": {
              "usage": 20
            }
          }
        },
        "outer_box": {
          "carryover": 58,
          "days": {
            "16": {
              "usage": 14
            },
            "22": {
              "usage": 1
            }
          }
        }
      },
      "s5": {
        "metal": {
          "carryover": 486,
          "days": {
            "15": {
              "usage": 200
            },
            "22": {
              "usage": 20
            }
          }
        },
        "inner_box": {
          "carryover": 59,
          "days": {
            "16": {
              "usage": 20
            },
            "22": {
              "usage": 2
            },
            "30": {
              "usage": 1
            }
          }
        },
        "outer_box": {
          "carryover": 37,
          "days": {
            "16": {
              "usage": 4
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 0,
          "days": {}
        }
      }
    }
  },
  "2025-6": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 290,
          "days": {}
        },
        "inner_box": {
          "carryover": 36,
          "days": {}
        },
        "outer_box": {
          "carryover": 13,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 427,
          "days": {
            "2": {
              "usage": 20
            }
          }
        },
        "inner_box": {
          "carryover": 25,
          "days": {
            "2": {
              "usage": 2
            }
          }
        },
        "outer_box": {
          "carryover": 6,
          "days": {}
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 269,
          "days": {}
        }
      },
      "s4": {
        "metal": {
          "carryover": 220,
          "days": {}
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 76,
          "days": {}
        },
        "outer_box": {
          "carryover": 43,
          "days": {}
        }
      },
      "s5": {
        "metal": {
          "carryover": 266,
          "days": {}
        },
        "inner_box": {
          "carryover": 36,
          "days": {
            "23": {
              "usage": 20
            },
            "26": {
              "arrival": 50
            }
          }
        },
        "outer_box": {
          "carryover": 33,
          "days": {
            "23": {
              "usage": 4
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 41,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 28,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {
            "26": {
              "arrival": 296
            }
          }
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {
            "26": {
              "arrival": 300
            }
          }
        }
      },
      "box": {
        "box": {
          "carryover": 60,
          "days": {
            "30": {
              "usage": 40
            }
          }
        }
      }
    }
  },
  "2025-7": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 290,
          "days": {
            "1": {
              "usage": 10
            },
            "23": {
              "usage": 50
            }
          }
        },
        "inner_box": {
          "carryover": 36,
          "days": {
            "1": {
              "usage": 10
            },
            "23": {
              "usage": 5
            }
          }
        },
        "outer_box": {
          "carryover": 13,
          "days": {
            "23": {
              "usage": 1
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 407,
          "days": {
            "23": {
              "usage": 50
            },
            "28": {
              "usage": 30
            }
          }
        },
        "inner_box": {
          "carryover": 23,
          "days": {
            "23": {
              "usage": 5
            },
            "28": {
              "usage": 3
            },
            "31": {
              "arrival": 50
            }
          }
        },
        "outer_box": {
          "carryover": 6,
          "days": {
            "23": {
              "usage": 1
            },
            "28": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 269,
          "days": {
            "16": {
              "arrival": 500
            },
            "23": {
              "usage": 100
            }
          }
        }
      },
      "s4": {
        "metal": {
          "carryover": 220,
          "days": {
            "16": {
              "arrival": 500
            },
            "23": {
              "usage": 400
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 76,
          "days": {
            "23": {
              "usage": 50
            },
            "31": {
              "arrival": 100
            }
          }
        },
        "outer_box": {
          "carryover": 43,
          "days": {
            "23": {
              "usage": 10
            }
          }
        }
      },
      "s5": {
        "metal": {
          "carryover": 266,
          "days": {
            "16": {
              "arrival": 500
            },
            "23": {
              "usage": 100
            }
          }
        },
        "inner_box": {
          "carryover": 66,
          "days": {
            "23": {
              "usage": 10
            }
          }
        },
        "outer_box": {
          "carryover": 29,
          "days": {
            "23": {
              "usage": 2
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 41,
          "days": {
            "25": {
              "arrival": 540
            }
          }
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 28,
          "days": {
            "25": {
              "arrival": 525
            }
          }
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 60,
          "days": {
            "3": {
              "arrival": 200
            }
          }
        }
      }
    }
  },
  "2025-8": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 230,
          "days": {
            "20": {
              "usage": 50
            },
            "22": {
              "arrival": 36
            },
            "26": {
              "usage": 70
            },
            "29": {
              "usage": 50
            }
          }
        },
        "inner_box": {
          "carryover": 26,
          "days": {
            "26": {
              "usage": 7
            }
          }
        },
        "outer_box": {
          "carryover": 12,
          "days": {
            "26": {
              "usage": 2
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 327,
          "days": {
            "26": {
              "usage": 30
            },
            "29": {
              "usage": 157
            }
          }
        },
        "inner_box": {
          "carryover": 65,
          "days": {
            "26": {
              "usage": 3
            }
          }
        },
        "outer_box": {
          "carryover": 4,
          "days": {
            "26": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 669,
          "days": {}
        }
      },
      "s4": {
        "metal": {
          "carryover": 320,
          "days": {
            "18": {
              "usage": 10
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 126,
          "days": {
            "18": {
              "usage": 1
            }
          }
        },
        "outer_box": {
          "carryover": 33,
          "days": {}
        }
      },
      "s5": {
        "metal": {
          "carryover": 666,
          "days": {
            "17": {
              "usage": 6
            },
            "18": {
              "usage": 10
            }
          }
        },
        "inner_box": {
          "carryover": 56,
          "days": {
            "18": {
              "usage": 1
            }
          }
        },
        "outer_box": {
          "carryover": 27,
          "days": {}
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  },
  "2025-9": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 110,
          "days": {
            "1": {
              "arrival": 282,
              "usage": 24
            },
            "10": {
              "usage": 30
            },
            "16": {
              "usage": 10
            },
            "19": {
              "usage": 2
            },
            "25": {
              "usage": 50
            }
          }
        },
        "inner_box": {
          "carryover": 19,
          "days": {
            "10": {
              "usage": 3
            },
            "16": {
              "usage": 1
            },
            "25": {
              "usage": 5
            }
          }
        },
        "outer_box": {
          "carryover": 11,
          "days": {
            "10": {
              "usage": 1
            },
            "25": {
              "usage": 1
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 100,
          "days": {
            "19": {
              "usage": 2
            },
            "25": {
              "usage": 30
            }
          }
        },
        "inner_box": {
          "carryover": 58,
          "days": {
            "22": {
              "usage": 1
            },
            "25": {
              "usage": 3
            }
          }
        },
        "outer_box": {
          "carryover": 3,
          "days": {
            "25": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 669,
          "days": {}
        }
      },
      "s4": {
        "metal": {
          "carryover": 310,
          "days": {}
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 125,
          "days": {
            "25": {
              "usage": 50
            }
          }
        },
        "outer_box": {
          "carryover": 33,
          "days": {
            "25": {
              "usage": 10
            }
          }
        }
      },
      "s5": {
        "metal": {
          "carryover": 650,
          "days": {}
        },
        "inner_box": {
          "carryover": 55,
          "days": {
            "25": {
              "usage": 10
            }
          }
        },
        "outer_box": {
          "carryover": 27,
          "days": {
            "25": {
              "usage": 2
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  },
  "2025-10": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 28,
          "days": {
            "2": {
              "usage": 10
            },
            "9": {
              "arrival": 185,
              "usage": 30
            },
            "23": {
              "usage": 10
            },
            "27": {
              "usage": 50
            }
          }
        },
        "inner_box": {
          "carryover": 11,
          "days": {
            "1": {
              "arrival": 5
            },
            "2": {
              "usage": 1
            },
            "10": {
              "usage": 3
            },
            "23": {
              "usage": 1
            },
            "27": {
              "usage": 5
            }
          }
        },
        "outer_box": {
          "carryover": 9,
          "days": {
            "1": {
              "arrival": 10
            },
            "10": {
              "usage": 1
            },
            "27": {
              "usage": 1
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 48,
          "days": {
            "1": {
              "usage": 10
            },
            "9": {
              "arrival": 444,
              "usage": 10
            },
            "23": {
              "usage": 10
            },
            "27": {
              "usage": 30
            }
          }
        },
        "inner_box": {
          "carryover": 52,
          "days": {
            "1": {
              "usage": 3
            },
            "10": {
              "usage": 1
            },
            "23": {
              "usage": 1
            },
            "27": {
              "usage": 3
            }
          }
        },
        "outer_box": {
          "carryover": 2,
          "days": {
            "1": {
              "arrival": 10
            },
            "23": {
              "usage": 1
            },
            "27": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 669,
          "days": {}
        }
      },
      "s4": {
        "metal": {
          "carryover": 310,
          "days": {
            "9": {
              "arrival": 500,
              "usage": 296
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 75,
          "days": {}
        },
        "outer_box": {
          "carryover": 23,
          "days": {
            "1": {
              "arrival": 39
            }
          }
        }
      },
      "s5": {
        "metal": {
          "carryover": 650,
          "days": {
            "10": {
              "usage": 11
            }
          }
        },
        "inner_box": {
          "carryover": 45,
          "days": {
            "1": {
              "arrival": 1
            }
          }
        },
        "outer_box": {
          "carryover": 25,
          "days": {}
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  },
  "2025-11": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 83,
          "days": {
            "6": {
              "usage": 10
            },
            "13": {
              "arrival": 288,
              "usage": 5
            },
            "14": {
              "usage": 66
            },
            "21": {
              "usage": 50
            }
          }
        },
        "inner_box": {
          "carryover": 3,
          "days": {
            "6": {
              "usage": 1
            },
            "7": {
              "arrival": 48
            },
            "11": {
              "arrival": 50
            },
            "13": {
              "usage": 1
            },
            "21": {
              "usage": 5
            }
          }
        },
        "outer_box": {
          "carryover": 16,
          "days": {
            "7": {
              "usage": 2
            },
            "21": {
              "usage": 1
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 412,
          "days": {
            "6": {
              "usage": 10
            },
            "13": {
              "usage": 5
            },
            "19": {
              "usage": 10
            },
            "21": {
              "usage": 30
            }
          }
        },
        "inner_box": {
          "carryover": 42,
          "days": {
            "6": {
              "usage": 1
            },
            "7": {
              "arrival": 50
            },
            "11": {
              "arrival": 50
            },
            "13": {
              "usage": 1
            },
            "19": {
              "usage": 1
            },
            "21": {
              "usage": 3
            }
          }
        },
        "outer_box": {
          "carryover": 12,
          "days": {
            "21": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 669,
          "days": {
            "14": {
              "usage": 100
            }
          }
        }
      },
      "s4": {
        "metal": {
          "carryover": 514,
          "days": {
            "14": {
              "usage": 400
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 75,
          "days": {
            "7": {
              "arrival": 1
            },
            "11": {
              "arrival": 100
            },
            "17": {
              "usage": 50
            }
          }
        },
        "outer_box": {
          "carryover": 62,
          "days": {
            "7": {
              "arrival": 1
            },
            "17": {
              "usage": 10
            }
          }
        }
      },
      "s5": {
        "metal": {
          "carryover": 0,
          "days": {
            "1": {
              "arrival": 53
            },
            "2": {
              "arrival": 62
            },
            "3": {
              "arrival": 62
            },
            "4": {
              "arrival": 62
            },
            "5": {
              "arrival": 62
            },
            "6": {
              "arrival": 62
            },
            "7": {
              "arrival": 63
            },
            "8": {
              "arrival": 63
            },
            "9": {
              "arrival": 63
            },
            "10": {
              "arrival": 63
            },
            "11": {
              "arrival": 63
            },
            "12": {
              "arrival": 63
            },
            "13": {
              "arrival": 63
            },
            "14": {
              "arrival": 63
            },
            "15": {
              "arrival": 63
            },
            "16": {
              "arrival": 63
            },
            "17": {
              "arrival": 53
            },
            "18": {
              "arrival": 53
            },
            "19": {
              "arrival": 53
            },
            "20": {
              "arrival": 53
            },
            "21": {
              "arrival": 53
            },
            "22": {
              "arrival": 53
            },
            "23": {
              "arrival": 53
            },
            "24": {
              "arrival": 53
            },
            "25": {
              "arrival": 53
            },
            "26": {
              "arrival": 53
            },
            "27": {
              "arrival": 53
            },
            "28": {
              "arrival": 53
            },
            "29": {
              "arrival": 53
            },
            "30": {
              "arrival": 53
            }
          }
        },
        "inner_box": {
          "carryover": 0,
          "days": {
            "1": {
              "arrival": 539
            },
            "2": {
              "arrival": 639
            },
            "3": {
              "arrival": 639
            },
            "4": {
              "arrival": 639
            },
            "5": {
              "arrival": 639
            },
            "6": {
              "arrival": 639
            },
            "7": {
              "arrival": 639
            },
            "8": {
              "arrival": 639
            },
            "9": {
              "arrival": 639
            },
            "10": {
              "arrival": 639
            },
            "11": {
              "arrival": 639,
              "usage": 45
            },
            "12": {
              "arrival": 639
            },
            "13": {
              "arrival": 639
            },
            "14": {
              "arrival": 539
            },
            "15": {
              "arrival": 539
            },
            "16": {
              "arrival": 539
            },
            "17": {
              "arrival": 539
            },
            "18": {
              "arrival": 539
            },
            "19": {
              "arrival": 539
            },
            "20": {
              "arrival": 539
            },
            "21": {
              "arrival": 539
            },
            "22": {
              "arrival": 539
            },
            "23": {
              "arrival": 539
            },
            "24": {
              "arrival": 539
            },
            "25": {
              "arrival": 539
            },
            "26": {
              "arrival": 539
            },
            "27": {
              "arrival": 539
            },
            "28": {
              "arrival": 539
            },
            "29": {
              "arrival": 539
            },
            "30": {
              "arrival": 539
            }
          }
        },
        "outer_box": {
          "carryover": 0,
          "days": {
            "1": {
              "arrival": 71
            },
            "2": {
              "arrival": 46
            },
            "3": {
              "arrival": 46
            },
            "4": {
              "arrival": 46
            },
            "5": {
              "arrival": 46
            },
            "6": {
              "arrival": 46
            },
            "7": {
              "arrival": 46
            },
            "8": {
              "arrival": 46
            },
            "9": {
              "arrival": 46
            },
            "10": {
              "arrival": 46
            },
            "11": {
              "arrival": 91
            },
            "12": {
              "arrival": 91
            },
            "13": {
              "arrival": 91
            },
            "14": {
              "arrival": 91
            },
            "15": {
              "arrival": 91
            },
            "16": {
              "arrival": 91
            },
            "17": {
              "arrival": 81
            },
            "18": {
              "arrival": 81
            },
            "19": {
              "arrival": 81
            },
            "20": {
              "arrival": 81
            },
            "21": {
              "arrival": 81
            },
            "22": {
              "arrival": 81
            },
            "23": {
              "arrival": 81
            },
            "24": {
              "arrival": 81
            },
            "25": {
              "arrival": 71
            },
            "26": {
              "arrival": 71
            },
            "27": {
              "arrival": 71
            },
            "28": {
              "arrival": 71
            },
            "29": {
              "arrival": 71
            },
            "30": {
              "arrival": 71
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  },
  "2025-12": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 318,
          "days": {
            "1": {
              "usage": 5
            },
            "9": {
              "usage": 20
            },
            "15": {
              "usage": 5
            },
            "23": {
              "usage": 10
            },
            "25": {
              "usage": 30
            }
          }
        },
        "inner_box": {
          "carryover": 95,
          "days": {
            "1": {
              "usage": 1
            },
            "9": {
              "usage": 2
            },
            "15": {
              "usage": 1
            },
            "23": {
              "usage": 2
            }
          }
        },
        "outer_box": {
          "carryover": 15,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 327,
          "days": {
            "1": {
              "usage": 5
            },
            "9": {
              "usage": 10
            },
            "11": {
              "usage": 5
            },
            "23": {
              "usage": 10
            },
            "25": {
              "arrival": 10,
              "usage": 10
            }
          }
        },
        "inner_box": {
          "carryover": 80,
          "days": {
            "9": {
              "usage": 1
            },
            "11": {
              "usage": 1
            }
          }
        },
        "outer_box": {
          "carryover": 11,
          "days": {}
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 569,
          "days": {
            "25": {
              "usage": 100
            }
          }
        }
      },
      "s4": {
        "metal": {
          "carryover": 114,
          "days": {
            "25": {
              "usage": 78
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 126,
          "days": {}
        },
        "outer_box": {
          "carryover": 53,
          "days": {}
        }
      },
      "s5": {
        "metal": {
          "carryover": 539,
          "days": {
            "25": {
              "usage": 83
            }
          }
        },
        "inner_box": {
          "carryover": 71,
          "days": {
            "10": {
              "usage": 30
            }
          }
        },
        "outer_box": {
          "carryover": 19,
          "days": {
            "10": {
              "usage": 6
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  },
  "2026-1": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 268,
          "days": {
            "16": {
              "arrival": 310,
              "usage": 10
            },
            "19": {
              "usage": 50
            },
            "30": {
              "usage": 20
            }
          }
        },
        "inner_box": {
          "carryover": 92,
          "days": {
            "16": {
              "usage": 1
            },
            "19": {
              "usage": 5
            },
            "30": {
              "usage": 2
            }
          }
        },
        "outer_box": {
          "carryover": 15,
          "days": {
            "19": {
              "usage": 1
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 312,
          "days": {
            "16": {
              "usage": 20
            },
            "19": {
              "usage": 50
            },
            "26": {
              "usage": 30
            }
          }
        },
        "inner_box": {
          "carryover": 79,
          "days": {
            "16": {
              "usage": 2
            },
            "19": {
              "usage": 5
            },
            "26": {
              "usage": 3
            }
          }
        },
        "outer_box": {
          "carryover": 11,
          "days": {
            "19": {
              "usage": 1
            },
            "26": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 469,
          "days": {
            "16": {
              "usage": 90
            }
          }
        }
      },
      "s4": {
        "metal": {
          "carryover": 36,
          "days": {
            "16": {
              "arrival": 500,
              "usage": 90
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 126,
          "days": {
            "16": {
              "usage": 18
            }
          }
        },
        "outer_box": {
          "carryover": 53,
          "days": {
            "16": {
              "usage": 4
            }
          }
        }
      },
      "s5": {
        "metal": {
          "carryover": 456,
          "days": {
            "16": {
              "usage": 100
            }
          }
        },
        "inner_box": {
          "carryover": 41,
          "days": {
            "16": {
              "usage": 10
            }
          }
        },
        "outer_box": {
          "carryover": 13,
          "days": {
            "16": {
              "usage": 2
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  },
  "2026-2": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 463,
          "days": {
            "3": {
              "usage": 5
            },
            "9": {
              "usage": 10
            },
            "13": {
              "usage": 10
            },
            "20": {
              "usage": 10
            },
            "26": {
              "usage": 6
            }
          }
        },
        "inner_box": {
          "carryover": 79,
          "days": {
            "3": {
              "usage": 1
            },
            "9": {
              "usage": 1
            },
            "13": {
              "usage": 1
            },
            "20": {
              "usage": 1
            },
            "26": {
              "usage": 1
            }
          }
        },
        "outer_box": {
          "carryover": 14,
          "days": {
            "9": {
              "usage": 1
            }
          }
        }
      },
      "medium": {
        "metal": {
          "carryover": 202,
          "days": {
            "3": {
              "usage": 5
            },
            "9": {
              "usage": 10
            },
            "13": {
              "usage": 10
            },
            "17": {
              "usage": 20
            },
            "19": {
              "usage": 5
            },
            "25": {
              "usage": 10
            }
          }
        },
        "inner_box": {
          "carryover": 79,
          "days": {
            "9": {
              "usage": 1
            },
            "13": {
              "usage": 1
            },
            "17": {
              "usage": 2
            },
            "25": {
              "usage": 1
            }
          }
        },
        "outer_box": {
          "carryover": 9,
          "days": {
            "9": {
              "usage": 1
            },
            "18": {
              "usage": 1
            }
          }
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 379,
          "days": {
            "18": {
              "usage": 100
            }
          }
        }
      },
      "s4": {
        "metal": {
          "carryover": 446,
          "days": {
            "18": {
              "usage": 400
            }
          }
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 108,
          "days": {
            "18": {
              "usage": 50
            }
          }
        },
        "outer_box": {
          "carryover": 49,
          "days": {
            "18": {
              "usage": 10
            }
          }
        }
      },
      "s5": {
        "metal": {
          "carryover": 356,
          "days": {
            "18": {
              "usage": 100
            }
          }
        },
        "inner_box": {
          "carryover": 31,
          "days": {
            "18": {
              "usage": 10
            }
          }
        },
        "outer_box": {
          "carryover": 11,
          "days": {
            "18": {
              "usage": 2
            }
          }
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  },
  "2026-3": {
    "sn2": {
      "small": {
        "metal": {
          "carryover": 388,
          "days": {}
        },
        "inner_box": {
          "carryover": 71,
          "days": {}
        },
        "outer_box": {
          "carryover": 13,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 147,
          "days": {
            "9": {
              "usage": 10
            }
          }
        },
        "inner_box": {
          "carryover": 74,
          "days": {
            "9": {
              "usage": 1
            }
          }
        },
        "outer_box": {
          "carryover": 8,
          "days": {}
        }
      }
    },
    "iwatsuki": {
      "s3": {
        "metal": {
          "carryover": 279,
          "days": {}
        }
      },
      "s4": {
        "metal": {
          "carryover": 46,
          "days": {}
        }
      },
      "s3_4": {
        "inner_box": {
          "carryover": 58,
          "days": {}
        },
        "outer_box": {
          "carryover": 39,
          "days": {}
        }
      },
      "s5": {
        "metal": {
          "carryover": 256,
          "days": {}
        },
        "inner_box": {
          "carryover": 21,
          "days": {}
        },
        "outer_box": {
          "carryover": 9,
          "days": {}
        }
      }
    },
    "us": {
      "small": {
        "metal": {
          "carryover": 331,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "medium": {
        "metal": {
          "carryover": 581,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "large": {
        "metal": {
          "carryover": 553,
          "days": {}
        },
        "urethane_thick": {
          "carryover": 0,
          "days": {}
        },
        "urethane_thin": {
          "carryover": 0,
          "days": {}
        }
      },
      "box": {
        "box": {
          "carryover": 260,
          "days": {}
        }
      }
    }
  }
};;

function ensureSnowsprintBagData(monthData) {
    if (!monthData || typeof monthData !== 'object' || Array.isArray(monthData)) return false;

    let changed = false;
    if (!monthData.iwatsuki || typeof monthData.iwatsuki !== 'object' || Array.isArray(monthData.iwatsuki)) {
        monthData.iwatsuki = {};
        changed = true;
    }

    const iwatsukiData = monthData.iwatsuki;
    if (!iwatsukiData.bag || typeof iwatsukiData.bag !== 'object' || Array.isArray(iwatsukiData.bag)) {
        iwatsukiData.bag = {};
        changed = true;
    }

    const bagData = iwatsukiData.bag;
    if (!bagData.bag || typeof bagData.bag !== 'object' || Array.isArray(bagData.bag)) {
        bagData.bag = { carryover: 0, days: {} };
        changed = true;
    } else {
        if (!Object.prototype.hasOwnProperty.call(bagData.bag, 'carryover')) {
            bagData.bag.carryover = 0;
            changed = true;
        }
        if (!bagData.bag.days || typeof bagData.bag.days !== 'object' || Array.isArray(bagData.bag.days)) {
            bagData.bag.days = {};
            changed = true;
        }
    }

    return changed;
}

function ensureSnowsprintConfiguredItems() {
    let changed = false;
    Object.keys(snowsprintAllData || {}).forEach(key => {
        if (ensureSnowsprintBagData(snowsprintAllData[key])) changed = true;
    });
    return changed;
}

function initSnowsprint() {
    const stored = safeLocalStorageGetItem(SNOWSPRINT_STORAGE_KEY);
    if (stored) {
        try {
            const parsed = JSON.parse(stored);
            snowsprintAllData = parsed && typeof parsed === 'object' && !Array.isArray(parsed)
                ? parsed
                : JSON.parse(JSON.stringify(SNOWSPRINT_INITIAL_DATA));
        } catch (e) {
            snowsprintAllData = JSON.parse(JSON.stringify(SNOWSPRINT_INITIAL_DATA));
        }
    } else {
        snowsprintAllData = JSON.parse(JSON.stringify(SNOWSPRINT_INITIAL_DATA));
        safeLocalStorageSetItem(SNOWSPRINT_STORAGE_KEY, JSON.stringify(snowsprintAllData));
                scheduleDailyBackupRefresh();
    }

    ensureSnowsprintMonth(snowsprintCurrentYear, snowsprintCurrentMonth, false);
    const snowsprintConfigChanged = ensureSnowsprintConfiguredItems();
    // Initial catch-up propagation
    propagateSnowSprintCarryover(snowsprintCurrentYear, snowsprintCurrentMonth);
    setupSnowsprintMonthSelector();

    if (database && window.SharedSync && !snowsprintDataSync) {
        snowsprintDataSync = SharedSync.createPathSync({
            database,
            path: SNOWSPRINT_DB_PATH,
            viewSelector: '#snowsprint-view-container, #snCommentPopup',
            emptyValue: {},
            pendingStorageKey: SNOWSPRINT_STORAGE_KEY + '_pending_sync',
            serverSnapshotStorageKey: SNOWSPRINT_STORAGE_KEY + '_server_snapshot',
            getLocal: () => snowsprintAllData,
            setLocal: value => {
                snowsprintAllData = value;
                if (ensureSnowsprintConfiguredItems()) snowsprintConfigNeedsSync = true;
                safeLocalStorageSetItem(SNOWSPRINT_STORAGE_KEY, JSON.stringify(snowsprintAllData));
                scheduleDailyBackupRefresh();
            },
            onRemote: (value, meta) => {
                const configChanged = ensureSnowsprintConfiguredItems() || snowsprintConfigNeedsSync;
                if (configChanged && snowsprintDataSync) {
                    snowsprintConfigNeedsSync = false;
                    snowsprintDataSync.save(snowsprintAllData, { automatic: true });
                }
                ensureSnowsprintMonth(snowsprintCurrentYear, snowsprintCurrentMonth, true);
                if (SharedSync.canRenderView('#snowsprint-view-container', meta)
                    && snowsprintViewContainer.style.display === 'block') renderSnowsprint();
            }
        });
    }

    if (snowsprintConfigChanged) {
        safeLocalStorageSetItem(SNOWSPRINT_STORAGE_KEY, JSON.stringify(snowsprintAllData));
        scheduleDailyBackupRefresh();
        if (snowsprintDataSync?.isReady()) {
            snowsprintConfigNeedsSync = false;
            snowsprintDataSync.save(snowsprintAllData, { automatic: true });
        } else {
            snowsprintConfigNeedsSync = true;
        }
    }
}

function ensureSnowsprintMonth(year, month, shouldSave = true) {
    const key = `${year}-${month}`;
    if (!snowsprintAllData[key]) {
        let prevY = year;
        let prevM = month - 1;
        if (prevM === 0) { prevY--; prevM = 12; }
        const prevKey = `${prevY}-${prevM}`;
        const prevData = snowsprintAllData[prevKey];
        
        // Use previous month's actual data structure (like sliver/roll inventory)
        // Fall back to initial data template only if no previous month exists
        const sourceData = prevData || SNOWSPRINT_INITIAL_DATA['2025-5'] || {};
        const newData = JSON.parse(JSON.stringify(sourceData));
        
        const lastDay = prevData ? new Date(prevY, prevM, 0).getDate() : 0;
        
        const resetDaysAndCalculateCarry = (obj, prevObj) => {
            if (typeof obj === 'object' && obj !== null) {
                if (obj.hasOwnProperty('carryover') && obj.hasOwnProperty('days')) {
                    // Calculate end balance from previous month's data
                    if (prevObj) {
                        let rem = prevObj.carryover || 0;
                        if (prevObj.days) {
                            for (let i = 1; i <= lastDay; i++) {
                                const d = prevObj.days[i];
                                if (d) {
                                    rem += (d.arrival || 0) - (d.usage || 0);
                                }
                            }
                        }
                        obj.carryover = rem;
                    } else {
                        obj.carryover = 0;
                    }
                    // Reset days for the new month
                    obj.days = {};
                } else {
                    for (let k in obj) {
                        resetDaysAndCalculateCarry(obj[k], prevObj ? prevObj[k] : null);
                    }
                }
            }
        };
        
        resetDaysAndCalculateCarry(newData, prevData);
        snowsprintAllData[key] = newData;
        if (shouldSave) saveSnowsprintData(false); // 自動作成時は履歴を作動させない
    }
}

function setupSnowsprintMonthSelector() {
    const ySel = document.getElementById('yearSelectSnowsprint');
    const mSel = document.getElementById('monthSelectSnowsprint');
    const pBtn = document.getElementById('prevMonthSnowsprint');
    const nBtn = document.getElementById('nextMonthSnowsprint');

    if (!ySel || !mSel) return;

    ySel.innerHTML = '';
    for (let y = 2024; y <= 2100; y++) {
        const opt = document.createElement('option');
        opt.value = y; opt.textContent = y; ySel.appendChild(opt);
    }
    mSel.innerHTML = '';
    for (let m = 1; m <= 12; m++) {
        const opt = document.createElement('option');
        opt.value = m; opt.textContent = m; mSel.appendChild(opt);
    }

    ySel.value = snowsprintCurrentYear;
    mSel.value = snowsprintCurrentMonth;

    const update = () => {
        closeSnowsprintComment();
        snowsprintCurrentYear = parseInt(ySel.value);
        snowsprintCurrentMonth = parseInt(mSel.value);
        ensureSnowsprintMonth(snowsprintCurrentYear, snowsprintCurrentMonth);
        renderSnowsprint();
    };

    ySel.addEventListener('change', update);
    mSel.addEventListener('change', update);

    pBtn?.addEventListener('click', () => {
        let y = parseInt(ySel.value), m = parseInt(mSel.value);
        m--; if (m < 1) { m = 12; y--; }
        if (y >= 2024) { ySel.value = y; mSel.value = m; update(); }
    });
    nBtn?.addEventListener('click', () => {
        let y = parseInt(ySel.value), m = parseInt(mSel.value);
        m++; if (m > 12) { m = 1; y++; }
        if (y <= 2030) { ySel.value = y; mSel.value = m; update(); }
    });
}

function saveSnowsprintData(triggerHistory = true) {
    if (!canWriteAppData()) return false;
    safeLocalStorageSetItem(SNOWSPRINT_STORAGE_KEY, JSON.stringify(snowsprintAllData));
                scheduleDailyBackupRefresh();
    if (triggerHistory) triggerHistorySave();
    if (database) {
        // 空データ保護
        if (Object.keys(snowsprintAllData).length === 0) {
            console.warn('BLOCKED: Attempted to save empty snowsprintAllData to Firebase');
            return;
        }
        if (snowsprintDataSync) snowsprintDataSync.save(snowsprintAllData, { automatic: !triggerHistory });
        const el = document.getElementById('saveStatusSnowsprint');
        if (el) {
            el.textContent = '\u4fdd\u5b58\u3057\u307e\u3057\u305f ' + new Date().toLocaleTimeString();
            setTimeout(() => el.textContent = '', 3000);
        }
    }
}

function handleSnowsprintInput(e) {
    const target = e.target;
    if (!target.classList.contains('snowsprint-input')) return;
    
    let val = target.value.trim();
    if (val === '') val = 0; else val = parseInt(val);
    if (isNaN(val)) return;

    const category = target.dataset.category;
    const type1 = target.dataset.type1;
    const type2 = target.dataset.type2;
    const field = target.dataset.field;
    
    const key = `${snowsprintCurrentYear}-${snowsprintCurrentMonth}`;
    const dataObj = snowsprintAllData[key][category][type1][type2];

    if (field === "carryover") {
        dataObj.carryover = val;
        markSyncUpdated(dataObj);
    } else {
        const day = target.dataset.day;
        if (!dataObj.days) dataObj.days = {};
        if (!dataObj.days[day]) dataObj.days[day] = {};
        dataObj.days[day][field] = val;
        markSyncUpdated(dataObj.days[day]);
    }

    // Persist the edited value before the delayed carryover calculation.
    // This creates a SharedSync pending record immediately on iPhone too.
    safeLocalStorageSetItem(SNOWSPRINT_STORAGE_KEY, JSON.stringify(snowsprintAllData));
    scheduleDailyBackupRefresh();
    triggerHistorySave();
    if (snowsprintDataSync) snowsprintDataSync.save(snowsprintAllData);

    snowsprintPendingSaveContext = {
        year: snowsprintCurrentYear,
        month: snowsprintCurrentMonth
    };
    clearTimeout(snowsprintSaveTimer);
    snowsprintSaveTimer = setTimeout(flushSnowsprintPendingSave, 500);
}

function flushSnowsprintPendingSave() {
    const context = snowsprintPendingSaveContext;
    if (!context) return;

    clearTimeout(snowsprintSaveTimer);
    snowsprintSaveTimer = null;
    snowsprintPendingSaveContext = null;
    propagateSnowSprintCarryover(context.year, context.month);
    saveSnowsprintData();
    if (snowsprintDataSync) snowsprintDataSync.flush();
}

function handleSnowsprintChange(e) {
    recalculateSnowsprint();
}

function getSnowsprintBalance(dataObj, maxDay) {
    if (!dataObj) return 0;
    const carry = parseInt(dataObj.carryover);
    let rem = isNaN(carry) ? 0 : carry;
    if (!dataObj.days) return rem;
    for (let i = 1; i <= maxDay; i++) {
        const d = dataObj.days[i];
        if (d) {
            rem += (parseInt(d.arrival) || 0) - (parseInt(d.usage) || 0);
        }
    }
    return rem;
}

function renderSnowsprintGeneric(headId, bodyId, footId, configGroups, category) {
    const head = document.getElementById(headId);
    const body = document.getElementById(bodyId);
    const foot = document.getElementById(footId);
    if (!head || !body || !foot) return;

    let trMain = '<tr class="header-main-stock"><th rowspan="3" class="date-col-stock">日付</th>';
    let trSub1 = '<tr class="header-sub-stock">';
    let trSub2 = '<tr class="header-sub-stock">';
    
    configGroups.forEach((group) => {
        trMain += `<th colspan="${group.items.length * 3}" class="group-film-stock" style="background: ${group.bg}; color: ${group.color}; border: 1px solid var(--border);">${group.title}</th>`;
        group.items.forEach((item) => {
            trSub1 += `<th colspan="3" class="sub-film-stock" style="background: ${item.bg}; text-align: center; border: 1px solid var(--border);">${item.title}</th>`;
            trSub2 += `
                <th class="sub-film-stock"><span class="snow-text-desktop">入荷</span><span class="snow-text-mobile">入荷</span></th>
                <th class="sub-film-stock"><span class="usage-text-desktop">使用数</span><span class="usage-text-mobile">使用</span></th>
                <th class="sub-film-stock remaining-stock"><span class="snow-text-desktop">残数</span><span class="snow-text-mobile">残</span></th>
            `;
        });
    });
    trMain += '</tr>';
    trSub1 += '</tr>';
    trSub2 += '</tr>';
    head.innerHTML = trMain + trSub1 + trSub2;

    const dataKey = `${snowsprintCurrentYear}-${snowsprintCurrentMonth}`;
    let mData = snowsprintAllData[dataKey];
    if (!mData) {
        ensureSnowsprintMonth(snowsprintCurrentYear, snowsprintCurrentMonth);
        mData = snowsprintAllData[dataKey];
        if (!mData) return;
    }
    const secData = mData[category] || {};

    const getObj = (t1, t2) => {
        if (!secData[t1]) secData[t1] = {};
        if (!secData[t1][t2]) secData[t1][t2] = { carryover: 0, days: {} };
        return secData[t1][t2];
    };

    let carryRow = `<tr class="carryover-row" style="background: rgba(var(--primary-rgb), 0.05);"><td style="font-weight:700; padding:0.5rem; white-space:nowrap; border: 1px solid var(--border);">
        <span class="carryover-text-desktop">前月繰越</span>
        <span class="carryover-text-mobile">繰越</span>
    </td>`;
    configGroups.forEach(group => {
        group.items.forEach(item => {
            const dataObj = getObj(group.id, item.id);
            const hasCarryComment = (dataObj.carryover_comments || []).length > 0;
            const carryCommentTip = hasCarryComment ? escapeHtmlAttr(dataObj.carryover_comments[dataObj.carryover_comments.length - 1].text) : '';
            // Three columns per item: empty, empty, and carryover input in the balance column
            carryRow += `
                <td style="border: 1px solid var(--border);"></td>
                <td style="border: 1px solid var(--border);"></td>
                <td class="remaining-stock carry-cell${hasCarryComment ? ' sn-has-comment' : ''}" style="border: 1px solid var(--border); text-align: center; position: relative;" ${hasCarryComment ? 'title="' + carryCommentTip + '"' : ''}>
                    <input type="number" class="snowsprint-input carry-input" 
                        data-category="${category}" data-type1="${group.id}" data-type2="${item.id}" data-field="carryover"
                        value="${dataObj.carryover || 0}" min="0" style="width: 90%; background: transparent; border: none; font-weight: 800; color: var(--primary); text-align: center; padding: 2px;">
                </td>`;
        });
    });
    carryRow += '</tr>';
    
    const daysInMonth = new Date(snowsprintCurrentYear, snowsprintCurrentMonth, 0).getDate();
    let bodyRows = '';
    const todayStr = getTodayDateValue();
    
    for (let d = 1; d <= daysInMonth; d++) {
        const isHoliday = isRollHoliday(snowsprintCurrentYear, snowsprintCurrentMonth, d);
        const dObj = new Date(snowsprintCurrentYear, snowsprintCurrentMonth - 1, d);
        const dayOfWeek = dObj.getDay();
        const dateStr = `${snowsprintCurrentYear}-${String(snowsprintCurrentMonth).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
        const isToday = dateStr === todayStr;
        
        let rowClass = '';
        if (isToday) {
            rowClass = 'sliver-row-today';
        } else if (isHoliday) {
            rowClass = 'weekend-holiday';
        } else if (dayOfWeek === 0) {
            rowClass = 'weekend-sun';
        } else if (dayOfWeek === 6) {
            rowClass = 'weekend-sat';
        }
        
        bodyRows += `<tr class="${rowClass}" data-day="${d}">
            <td class="date-cell" style="border: 1px solid var(--border);">
                <div class="date-desktop">${snowsprintCurrentMonth}/${d}(${['日','月','火','水','木','金','土'][dayOfWeek]})</div>
                <div class="date-mobile">
                    <div class="date-num">${d}</div>
                    <div class="day-name">${['日','月','火','水','木','金','土'][dayOfWeek]}</div>
                </div>
            </td>`;
            
        configGroups.forEach(group => {
            group.items.forEach(item => {
                const dataObj = getObj(group.id, item.id);
                const dayData = (dataObj.days && dataObj.days[d]) ? dataObj.days[d] : {};
                const arr = dayData.arrival || '';
                const usa = dayData.usage || '';
                const bal = getSnowsprintBalance(dataObj, d);
                const arrComments = dayData.arrival_comments || [];
                const usaComments = dayData.usage_comments || [];
                const hasArrComment = arrComments.length > 0;
                const hasUsaComment = usaComments.length > 0;
                
                bodyRows += `
                    <td class="${hasArrComment ? 'sn-has-comment' : ''}" style="border: 1px solid var(--border); padding: 0.25rem; position: relative;" ${hasArrComment ? 'title="' + escapeHtmlAttr(arrComments[arrComments.length-1].text) + '"' : ''}><input type="number" class="snowsprint-input stock-input" data-category="${category}" data-type1="${group.id}" data-type2="${item.id}" data-field="arrival" data-day="${d}" value="${arr}" min="0" style="width: 100%; border: none; padding: 4px; text-align: center;"></td>
                    <td class="${hasUsaComment ? 'sn-has-comment' : ''}" style="border: 1px solid var(--border); padding: 0.25rem; position: relative;" ${hasUsaComment ? 'title="' + escapeHtmlAttr(usaComments[usaComments.length-1].text) + '"' : ''}><input type="number" class="snowsprint-input stock-input" data-category="${category}" data-type1="${group.id}" data-type2="${item.id}" data-field="usage" data-day="${d}" value="${usa}" min="0" style="width: 100%; border: none; padding: 4px; text-align: center;"></td>
                    <td class="remaining-stock ${bal < STOCK_LOW_THRESHOLD ? 'low-stock' : ''}" style="border: 1px solid var(--border);">${bal}</td>
                `;
            });
        });
        bodyRows += '</tr>';
    }
    
    body.innerHTML = carryRow + bodyRows;
    
    let footHtml = '<tr><td style="font-weight:700; border: 1px solid var(--border); text-align: center;">残</td>';
    configGroups.forEach(group => {
        group.items.forEach(item => {
            const dataObj = getObj(group.id, item.id);
            const bal = getSnowsprintBalance(dataObj, daysInMonth);
            footHtml += `
                <td style="font-weight:700; border: 1px solid var(--border); background: rgba(var(--primary-rgb), 0.05);">残</td>
                <td style="border: 1px solid var(--border);"></td>
                <td class="remaining-stock" style="font-weight:800; border: 1px solid var(--border); background: rgba(var(--primary-rgb), 0.05);">${bal}</td>
            `;
        });
    });
    footHtml += '</tr>';
    foot.innerHTML = footHtml;

    body.querySelectorAll('.snowsprint-input').forEach(el => {
        el.addEventListener('input', (e) => { 
            snowsprintLastEditTime = Date.now(); 
            handleSnowsprintInput(e);
        });
        el.addEventListener('change', handleSnowsprintChange);
        el.addEventListener('blur', flushSnowsprintPendingSave);
    });

    // Attach right-click (PC) and gestures (Mobile) for comment popup on input cells
    body.querySelectorAll('td').forEach(td => {
        const input = td.querySelector('.snowsprint-input');
        if (!input) return;
        
        const getCellInfo = () => ({
            category: input.dataset.category,
            type1: input.dataset.type1,
            type2: input.dataset.type2,
            field: input.dataset.field,
            day: input.dataset.day || null
        });

        const handleOpen = (e) => {
            if (e && e.preventDefault) e.preventDefault();
            openSnowsprintComment(getCellInfo(), td);
        };

        // --- PC Right Click ---
        td.addEventListener('contextmenu', handleOpen);

        // --- Mobile Gestures (Double Tap & Long Press) ---
        let pressTimer = null;
        let lastTap = 0;
        
        td.addEventListener('touchstart', (e) => {
            if (e.touches && e.touches.length > 1) return; // Ignore multi-touch
            
            const currentTime = new Date().getTime();
            const tapLength = currentTime - lastTap;
            
            if (tapLength > 0 && tapLength < 400) {
                // Double tap detected
                clearTimeout(pressTimer);
                handleOpen(e);
                lastTap = 0;
                return;
            }
            lastTap = currentTime;

            // Long press detected
            pressTimer = setTimeout(() => {
                if (window.navigator && window.navigator.vibrate) {
                    window.navigator.vibrate(50);
                }
                handleOpen();
            }, 600);
        }, { passive: false });

        const cancelPress = () => {
            if (pressTimer) clearTimeout(pressTimer);
        };

        td.addEventListener('touchend', cancelPress);
        td.addEventListener('touchmove', cancelPress);
        td.addEventListener('touchcancel', cancelPress);
    });

    carryRow = null; bodyRows = null; footHtml = null;
}

function recalculateSnowsprint() {
    renderSnowsprint();
}

function renderSnowsprintSizeTabs() {
    const container = document.getElementById('snSizeTabs');
    if (!container) return;
    const product = SNOWSPRINT_TAB_CONFIG[snowsprintActiveProduct];
    if (!product) return;

    container.innerHTML = product.sizes.map((size, i) =>
        `<button class="sn-size-tab${i === snowsprintActiveSize ? ' active' : ''}" data-size="${i}" onclick="switchSnowsprintSize(${i})">${size.label}</button>`
    ).join('');
}

function switchSnowsprintProduct(idx) {
    closeSnowsprintComment();
    snowsprintActiveProduct = idx;
    snowsprintActiveSize = 0;

    // Update product tab active state
    document.querySelectorAll('.sn-product-tab').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.product) === idx);
    });

    renderSnowsprintSizeTabs();
    renderSnowsprint();
}
window.switchSnowsprintProduct = switchSnowsprintProduct;

function switchSnowsprintSize(idx) {
    closeSnowsprintComment();
    snowsprintActiveSize = idx;

    // Update size tab active state
    document.querySelectorAll('.sn-size-tab').forEach(btn => {
        btn.classList.toggle('active', parseInt(btn.dataset.size) === idx);
    });

    renderSnowsprint();
}
window.switchSnowsprintSize = switchSnowsprintSize;

function renderSnowsprint() {
    const product = SNOWSPRINT_TAB_CONFIG[snowsprintActiveProduct];
    if (!product) return;

    // Ensure size tabs are rendered
    const sizeTabsEl = document.getElementById('snSizeTabs');
    if (sizeTabsEl && sizeTabsEl.children.length === 0) {
        renderSnowsprintSizeTabs();
    }

    // Clamp active size index
    if (snowsprintActiveSize >= product.sizes.length) {
        snowsprintActiveSize = 0;
    }

    const sizeConfig = product.sizes[snowsprintActiveSize];
    if (!sizeConfig) return;

    renderSnowsprintGeneric('snTabHead', 'snTabBody', 'snTabFoot', sizeConfig.config, sizeConfig.category);
    if (snCommentCurrentCell) renderSnowsprintCommentList();
}

// ========================================================= //
// ======= Snow Sprint Comment System (Sheets-style) ======= //
// ========================================================= //

function escapeHtmlAttr(str) {
    return (str || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function getSnowsprintCellComments(category, type1, type2, field, day) {
    try {
        const key = `${snowsprintCurrentYear}-${snowsprintCurrentMonth}`;
        const dataObj = snowsprintAllData[key][category][type1][type2];
        if (field === 'carryover') {
            return dataObj.carryover_comments || [];
        }
        return (dataObj.days && dataObj.days[day] && dataObj.days[day][`${field}_comments`]) || [];
    } catch (e) {
        return [];
    }
}

function setSnowsprintCellComments(category, type1, type2, field, day, comments) {
    const key = `${snowsprintCurrentYear}-${snowsprintCurrentMonth}`;
    if (!snowsprintAllData[key]) return;
    const secData = snowsprintAllData[key][category];
    if (!secData || !secData[type1] || !secData[type1][type2]) return;
    const dataObj = secData[type1][type2];

    if (field === 'carryover') {
        dataObj.carryover_comments = comments;
        markSyncUpdated(dataObj);
    } else {
        if (!dataObj.days) dataObj.days = {};
        if (!dataObj.days[day]) dataObj.days[day] = {};
        dataObj.days[day][`${field}_comments`] = comments;
        markSyncUpdated(dataObj.days[day]);
    }

    snowsprintLastEditTime = Date.now();
    saveSnowsprintData();
}

function getSnowsprintCommentCellLabel(cellInfo) {
    const { category, type1, type2, field, day } = cellInfo;
    const fieldLabels = { arrival: '入荷', usage: '使用数', carryover: '前月繰越' };
    const fieldLabel = fieldLabels[field] || field;
    const dayLabel = day ? `${snowsprintCurrentMonth}/${day}` : '';
    // Build a readable label
    let label = '';
    if (dayLabel) label += dayLabel + ' ';
    label += fieldLabel;
    return label;
}

function openSnowsprintComment(cellInfo, anchorEl) {
    snCommentCurrentCell = cellInfo;

    const overlay = document.getElementById('snCommentOverlay');
    const popup = document.getElementById('snCommentPopup');
    const cellInfoEl = document.getElementById('snCommentCellInfo');
    const input = document.getElementById('snCommentInput');

    // Set cell info label
    cellInfoEl.textContent = getSnowsprintCommentCellLabel(cellInfo);

    // Render existing comments
    renderSnowsprintCommentList();

    // Position popup near the clicked cell
    const rect = anchorEl.getBoundingClientRect();
    const isMobile = window.innerWidth <= 600;

    if (!isMobile) {
        const popupWidth = 340;
        let left = rect.right + 8;
        let top = rect.top;

        // Keep popup on screen
        if (left + popupWidth > window.innerWidth) {
            left = rect.left - popupWidth - 8;
        }
        if (left < 8) left = 8;
        if (top + 400 > window.innerHeight) {
            top = Math.max(8, window.innerHeight - 400);
        }

        popup.style.left = left + 'px';
        popup.style.top = top + 'px';
    }

    // Show overlay and popup
    overlay.classList.add('active');
    popup.classList.add('active');

    // Focus input
    input.value = '';
    clearTimeout(snCommentFocusTimer);
    snCommentFocusTimer = setTimeout(() => {
        snCommentFocusTimer = null;
        if (snCommentCurrentCell === cellInfo && popup.classList.contains('active')) {
            input.focus({ preventScroll: true });
        }
    }, 100);
}

function closeSnowsprintComment() {
    clearTimeout(snCommentFocusTimer);
    snCommentFocusTimer = null;
    const overlay = document.getElementById('snCommentOverlay');
    const popup = document.getElementById('snCommentPopup');
    if (overlay) overlay.classList.remove('active');
    if (popup) popup.classList.remove('active');
    snCommentCurrentCell = null;
}

function submitSnowsprintComment() {
    if (!snCommentCurrentCell) return;
    const input = document.getElementById('snCommentInput');
    const text = input.value.trim();
    if (!text) return;

    const { category, type1, type2, field, day } = snCommentCurrentCell;
    const comments = getSnowsprintCellComments(category, type1, type2, field, day);

    comments.push({ text: text, time: Date.now() });
    setSnowsprintCellComments(category, type1, type2, field, day, comments);

    input.value = '';
    renderSnowsprintCommentList();

    // Update cell indicator without full re-render
    updateSnowsprintCellIndicator(category, type1, type2, field, day);
}

function deleteSnowsprintComment(index) {
    if (!snCommentCurrentCell) return;
    const { category, type1, type2, field, day } = snCommentCurrentCell;
    const comments = getSnowsprintCellComments(category, type1, type2, field, day);

    comments.splice(index, 1);
    setSnowsprintCellComments(category, type1, type2, field, day, comments);

    renderSnowsprintCommentList();
    updateSnowsprintCellIndicator(category, type1, type2, field, day);

    // If no comments left, close popup
    if (comments.length === 0) {
        closeSnowsprintComment();
    }
}
window.deleteSnowsprintComment = deleteSnowsprintComment;

function updateSnowsprintCellIndicator(category, type1, type2, field, day) {
    // Find the input matching these data attributes
    const selector = field === 'carryover'
        ? `.snowsprint-input[data-category="${category}"][data-type1="${type1}"][data-type2="${type2}"][data-field="carryover"]`
        : `.snowsprint-input[data-category="${category}"][data-type1="${type1}"][data-type2="${type2}"][data-field="${field}"][data-day="${day}"]`;

    const input = document.querySelector(selector);
    if (!input) return;

    const td = input.closest('td');
    if (!td) return;

    const comments = getSnowsprintCellComments(category, type1, type2, field, day);
    if (comments.length > 0) {
        td.classList.add('sn-has-comment');
        td.title = comments[comments.length - 1].text;
    } else {
        td.classList.remove('sn-has-comment');
        td.title = '';
    }
}

function renderSnowsprintCommentList() {
    if (!snCommentCurrentCell) return;
    const listEl = document.getElementById('snCommentList');
    const { category, type1, type2, field, day } = snCommentCurrentCell;
    const comments = getSnowsprintCellComments(category, type1, type2, field, day);

    const signature = JSON.stringify(comments.map(comment => [comment.text, comment.time]));
    if (signature === snCommentListSignature) return;

    listEl.innerHTML = comments.map((c, i) => {
        const date = new Date(c.time);
        const timeStr = `${date.getMonth()+1}/${date.getDate()} ${String(date.getHours()).padStart(2,'0')}:${String(date.getMinutes()).padStart(2,'0')}`;
        return `
            <div class="sn-comment-item">
                <div class="sn-comment-item-header">
                    <div class="sn-comment-author-area">
                        <div class="sn-comment-avatar">U</div>
                        <span class="sn-comment-author">ユーザー</span>
                        <span class="sn-comment-time">${timeStr}</span>
                    </div>
                    <button class="sn-comment-delete" onclick="deleteSnowsprintComment(${i})" title="削除">🗑</button>
                </div>
                <div class="sn-comment-text">${escapeHtmlAttr(c.text)}</div>
            </div>
        `;
    }).join('');
    snCommentListSignature = signature;
}

// Wire up comment popup event listeners
(function initCommentPopup() {
    document.getElementById('snCommentClose')?.addEventListener('click', closeSnowsprintComment);
    const overlay = document.getElementById('snCommentOverlay');
    let overlayPressStarted = false;
    // The opening gesture began on a cell; only a new overlay press may dismiss.
    document.addEventListener('pointerdown', event => {
        overlayPressStarted = event.target === overlay && event.button === 0;
    }, true);
    document.addEventListener('pointercancel', () => {
        overlayPressStarted = false;
    }, true);
    overlay?.addEventListener('click', () => {
        const shouldClose = overlayPressStarted;
        overlayPressStarted = false;
        if (shouldClose) closeSnowsprintComment();
    });
    document.getElementById('snCommentSubmit')?.addEventListener('click', submitSnowsprintComment);
    document.getElementById('snCommentInput')?.addEventListener('keydown', function(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            submitSnowsprintComment();
        }
    });
    // Close on Escape key
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && snCommentCurrentCell) {
            closeSnowsprintComment();
        }
    });
})();

// Finally, start the application
// init() moved to the end of the file
function propagateSnowSprintCarryover(year, month) {
    let curY = parseInt(year);
    let curM = parseInt(month);
    
    // Propagate up to 24 months
    for (let i = 0; i < 24; i++) {
        const curKey = `${curY}-${curM}`;
        const curData = snowsprintAllData[curKey];
        if (!curData) break;

        let nextM = curM + 1;
        let nextY = curY;
        if (nextM > 12) { nextM = 1; nextY++; }
        
        const nextKey = `${nextY}-${nextM}`;
        if (!snowsprintAllData[nextKey]) break;

        const nextData = snowsprintAllData[nextKey];

        const syncObjects = (cData, nData) => {
            if (!cData || !nData) return;
            for (const k in cData) {
                if (!nData[k]) continue;
                const cObj = cData[k];
                const nObj = nData[k];
                if (cObj && nObj && typeof cObj === 'object') {
                    // Check if this is a leaf node (item level)
                    if ('carryover' in cObj) {
                        const lastDay = new Date(curY, curM, 0).getDate();
                        const endBal = getSnowsprintBalance(cObj, lastDay);
                        
                        // Force update next month's carryover
                        nObj.carryover = endBal;
                        
                        // Ensure days object exists in next month
                        if (!nObj.days) nObj.days = {};
                    } else {
                        // Recurse deeper into categories/groups
                        syncObjects(cObj, nObj);
                    }
                }
            }
        };

        syncObjects(curData, nextData);
        
        curY = nextY;
        curM = nextM;
    }
    safeLocalStorageSetItem(SNOWSPRINT_STORAGE_KEY, JSON.stringify(snowsprintAllData));
    scheduleDailyBackupRefresh();
}

// ==========================================
// ===== Hanapon Box Inventory Management ====
// ==========================================

const HANAPON_BOX_STORAGE_KEY = 'hanaponBoxInventoryData';
const HANAPON_BOX_DB_PATH = `${SECRET_KEY}/${isProduction ? 'hanapon_box_inventory' : 'hanapon_box_inventory_dev'}`;
const HANAPON_BOX_TYPES = [
    { key: 'ariake', name: '0649', bg: '#e0e7ff', color: '#4338ca' },
    { key: 'materials', name: '0588', bg: '#d1fae5', color: '#047857' },
    { key: 'large', name: '大', bg: '#fef3c7', color: '#b45309' }
];
const HANAPON_BOX_COMPANIES = [
    { key: 'limited', name: '有限' },
    { key: 'stock', name: '株式' }
];
const HANAPON_BOX_LEGACY_COMPANY_KEY = 'limited';

let hanaponBoxAllData = {};
let hanaponBoxSaveTimer = null;
let hanaponBoxPendingSaveContext = null;
let hanaponBoxCurrentYear = new Date().getFullYear();
let hanaponBoxCurrentMonth = new Date().getMonth() + 1;
let hanaponBoxActiveCompany = HANAPON_BOX_LEGACY_COMPANY_KEY;

function isHanaponBoxObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
}

function cloneHanaponBoxValue(value) {
    if (value === undefined) return undefined;
    try {
        return JSON.parse(JSON.stringify(value));
    } catch (error) {
        return value;
    }
}

function createHanaponBoxType(type, carryover = 0) {
    return {
        name: type.name,
        carryover: Number.isNaN(parseInt(carryover, 10)) ? 0 : parseInt(carryover, 10),
        days: {}
    };
}

function normalizeHanaponBoxType(typeData, type) {
    const normalized = isHanaponBoxObject(typeData)
        ? cloneHanaponBoxValue(typeData)
        : createHanaponBoxType(type);
    normalized.name = type.name;
    const carryover = parseInt(normalized.carryover, 10);
    normalized.carryover = Number.isNaN(carryover) ? 0 : carryover;
    if (!isHanaponBoxObject(normalized.days)) normalized.days = {};
    return normalized;
}

function syncHanaponBoxLegacyMonth(monthData) {
    if (!isHanaponBoxObject(monthData) || !isHanaponBoxObject(monthData[HANAPON_BOX_LEGACY_COMPANY_KEY])) return;
    HANAPON_BOX_TYPES.forEach(type => {
        const typeData = monthData[HANAPON_BOX_LEGACY_COMPANY_KEY][type.key];
        if (isHanaponBoxObject(typeData)) monthData[type.key] = cloneHanaponBoxValue(typeData);
    });
}

function getHanaponBoxPreviousType(previousData, companyKey, typeKey) {
    if (!isHanaponBoxObject(previousData)) return null;
    const companyData = previousData[companyKey];
    if (isHanaponBoxObject(companyData) && isHanaponBoxObject(companyData[typeKey])) {
        return companyData[typeKey];
    }
    if (companyKey === HANAPON_BOX_LEGACY_COMPANY_KEY && isHanaponBoxObject(previousData[typeKey])) {
        return previousData[typeKey];
    }
    return null;
}

function normalizeHanaponBoxData(value) {
    let data = {};
    if (isHanaponBoxObject(value)) {
        try {
            data = JSON.parse(JSON.stringify(value));
        } catch (error) {
            data = {};
        }
    }

    Object.keys(data).forEach(monthKey => {
        const monthData = data[monthKey];
        if (!isHanaponBoxObject(monthData)) return;

        const legacyTypes = {};
        HANAPON_BOX_TYPES.forEach(type => {
            if (isHanaponBoxObject(monthData[type.key])) {
                legacyTypes[type.key] = normalizeHanaponBoxType(monthData[type.key], type);
            }
        });

        HANAPON_BOX_COMPANIES.forEach(company => {
            const existingCompany = isHanaponBoxObject(monthData[company.key])
                ? monthData[company.key]
                : {};
            const companyData = {};
            HANAPON_BOX_TYPES.forEach(type => {
                const existingType = existingCompany[type.key];
                const legacyType = company.key === HANAPON_BOX_LEGACY_COMPANY_KEY
                    ? legacyTypes[type.key]
                    : null;
                companyData[type.key] = normalizeHanaponBoxType(existingType || legacyType, type);
            });
            monthData[company.key] = companyData;
        });

        // Keep the old three top-level fields as a compatibility copy for an
        // already-open older page. New edits are made in the company tabs.
        syncHanaponBoxLegacyMonth(monthData);
    });

    return data;
}

function createHanaponBoxMonth(previousData, previousYear, previousMonth) {
    const monthData = {};
    HANAPON_BOX_COMPANIES.forEach(company => {
        const companyData = {};
        HANAPON_BOX_TYPES.forEach(type => {
            const previousType = getHanaponBoxPreviousType(previousData, company.key, type.key);
            companyData[type.key] = createHanaponBoxType(
                type,
                previousType
                    ? calculateHanaponBoxEndBalance(previousType, previousYear, previousMonth)
                    : 0
            );
        });
        monthData[company.key] = companyData;
    });
    syncHanaponBoxLegacyMonth(monthData);
    return monthData;
}

function ensureHanaponBoxMonth(year, month, shouldSave = true) {
    const key = `${year}-${month}`;
    const previousMonth = month === 1 ? 12 : month - 1;
    const previousYear = month === 1 ? year - 1 : year;
    const previousData = hanaponBoxAllData[`${previousYear}-${previousMonth}`];

    if (!hanaponBoxAllData[key]) {
        hanaponBoxAllData[key] = createHanaponBoxMonth(previousData, previousYear, previousMonth);
        if (shouldSave) saveHanaponBoxData(false);
        return;
    }

    const monthData = hanaponBoxAllData[key];
    if (!isHanaponBoxObject(monthData)) return;

    const legacyTypes = {};
    HANAPON_BOX_TYPES.forEach(type => {
        if (isHanaponBoxObject(monthData[type.key])) {
            legacyTypes[type.key] = normalizeHanaponBoxType(monthData[type.key], type);
        }
    });

    HANAPON_BOX_COMPANIES.forEach(company => {
        const companyData = isHanaponBoxObject(monthData[company.key])
            ? monthData[company.key]
            : {};
        HANAPON_BOX_TYPES.forEach(type => {
            if (isHanaponBoxObject(companyData[type.key])) {
                companyData[type.key] = normalizeHanaponBoxType(companyData[type.key], type);
                return;
            }

            const legacyType = company.key === HANAPON_BOX_LEGACY_COMPANY_KEY
                ? legacyTypes[type.key]
                : null;
            const previousType = getHanaponBoxPreviousType(previousData, company.key, type.key);
            companyData[type.key] = legacyType
                ? normalizeHanaponBoxType(legacyType, type)
                : createHanaponBoxType(
                    type,
                    previousType
                        ? calculateHanaponBoxEndBalance(previousType, previousYear, previousMonth)
                        : 0
                );
        });
        monthData[company.key] = companyData;
    });

    syncHanaponBoxLegacyMonth(monthData);
}

function calculateHanaponBoxEndBalance(typeData, year, month, throughDay = null) {
    if (!typeData || typeof typeData !== 'object') return 0;
    let balance = parseInt(typeData.carryover, 10);
    if (Number.isNaN(balance)) balance = 0;

    const daysInMonth = throughDay || new Date(year, month, 0).getDate();
    for (let day = 1; day <= daysInMonth; day++) {
        const dayData = typeData.days && typeData.days[day];
        balance += parseInt(dayData?.incoming, 10) || 0;
        balance -= parseInt(dayData?.usage, 10) || 0;
    }
    return balance;
}

function refreshHanaponBoxMonthCarryover(year, month, companyKey = hanaponBoxActiveCompany) {
    if (!HANAPON_BOX_COMPANIES.some(company => company.key === companyKey)) {
        companyKey = HANAPON_BOX_LEGACY_COMPANY_KEY;
    }

    const currentYear = parseInt(year, 10);
    const currentMonth = parseInt(month, 10);
    const previousMonth = currentMonth === 1 ? 12 : currentMonth - 1;
    const previousYear = currentMonth === 1 ? currentYear - 1 : currentYear;
    const currentData = hanaponBoxAllData[`${currentYear}-${currentMonth}`];
    const previousData = hanaponBoxAllData[`${previousYear}-${previousMonth}`];
    const currentCompanyData = currentData?.[companyKey];
    if (!isHanaponBoxObject(currentData)
        || !isHanaponBoxObject(previousData)
        || !isHanaponBoxObject(currentCompanyData)) return false;

    let changed = false;
    HANAPON_BOX_TYPES.forEach(type => {
        const currentType = currentCompanyData[type.key];
        const previousType = getHanaponBoxPreviousType(previousData, companyKey, type.key);
        if (!isHanaponBoxObject(currentType) || !isHanaponBoxObject(previousType)) return;

        const expectedCarry = calculateHanaponBoxEndBalance(previousType, previousYear, previousMonth);
        const currentCarry = parseInt(currentType.carryover, 10);
        if (Number.isNaN(currentCarry) || currentCarry !== expectedCarry) {
            currentType.carryover = expectedCarry;
            changed = true;
        }
    });

    if (changed && companyKey === HANAPON_BOX_LEGACY_COMPANY_KEY) {
        syncHanaponBoxLegacyMonth(currentData);
    }
    return changed;
}

function initHanaponBox() {
    const stored = safeLocalStorageGetItem(HANAPON_BOX_STORAGE_KEY);
    if (stored) {
        try {
            hanaponBoxAllData = normalizeHanaponBoxData(JSON.parse(stored));
        } catch (error) {
            hanaponBoxAllData = {};
        }
    } else {
        hanaponBoxAllData = {};
    }

    ensureHanaponBoxMonth(hanaponBoxCurrentYear, hanaponBoxCurrentMonth, false);
    safeLocalStorageSetItem(HANAPON_BOX_STORAGE_KEY, JSON.stringify(hanaponBoxAllData));
    scheduleDailyBackupRefresh();
    setupHanaponBoxMonthSelector();
    setupHanaponBoxCompanyTabs();

    if (database && window.SharedSync && !hanaponBoxDataSync) {
        hanaponBoxDataSync = SharedSync.createPathSync({
            database,
            path: HANAPON_BOX_DB_PATH,
            viewSelector: '#hanapon-box-view-container',
            emptyValue: {},
            normalize: normalizeHanaponBoxData,
            mergeInitial: true,
            pendingStorageKey: HANAPON_BOX_STORAGE_KEY + '_pending_sync',
            serverSnapshotStorageKey: HANAPON_BOX_STORAGE_KEY + '_server_snapshot',
            getLocal: () => hanaponBoxAllData,
            setLocal: value => {
                hanaponBoxAllData = normalizeHanaponBoxData(value);
                ensureHanaponBoxMonth(hanaponBoxCurrentYear, hanaponBoxCurrentMonth, false);
                safeLocalStorageSetItem(HANAPON_BOX_STORAGE_KEY, JSON.stringify(hanaponBoxAllData));
                scheduleDailyBackupRefresh();
            },
            onRemote: (value, meta) => {
                ensureHanaponBoxMonth(hanaponBoxCurrentYear, hanaponBoxCurrentMonth, false);
                if (SharedSync.canRenderView('#hanapon-box-view-container', meta)
                    && hanaponBoxViewContainer.style.display === 'block') {
                    renderHanaponBox();
                }
            }
        });
    }
}

function setupHanaponBoxCompanyTabs() {
    const buttons = document.querySelectorAll('#hanaponBoxCompanyTabs [data-company]');
    if (!buttons.length) return;

    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const companyKey = button.dataset.company;
            if (!HANAPON_BOX_COMPANIES.some(company => company.key === companyKey)) return;
            hanaponBoxActiveCompany = companyKey;
            buttons.forEach(item => {
                const isActive = item.dataset.company === hanaponBoxActiveCompany;
                item.classList.toggle('active', isActive);
                item.setAttribute('aria-selected', String(isActive));
            });
            renderHanaponBox();
        });
    });
}

function setupHanaponBoxMonthSelector() {
    const yearSelect = document.getElementById('yearSelectHanaponBox');
    const monthSelect = document.getElementById('monthSelectHanaponBox');
    const previousButton = document.getElementById('prevMonthHanaponBox');
    const nextButton = document.getElementById('nextMonthHanaponBox');
    if (!yearSelect || !monthSelect) return;

    yearSelect.innerHTML = '';
    for (let year = 2024; year <= 2100; year++) {
        const option = document.createElement('option');
        option.value = year;
        option.textContent = year;
        yearSelect.appendChild(option);
    }

    monthSelect.innerHTML = '';
    for (let month = 1; month <= 12; month++) {
        const option = document.createElement('option');
        option.value = month;
        option.textContent = month;
        monthSelect.appendChild(option);
    }

    yearSelect.value = hanaponBoxCurrentYear;
    monthSelect.value = hanaponBoxCurrentMonth;

    const update = () => {
        hanaponBoxCurrentYear = parseInt(yearSelect.value, 10);
        hanaponBoxCurrentMonth = parseInt(monthSelect.value, 10);
        ensureHanaponBoxMonth(hanaponBoxCurrentYear, hanaponBoxCurrentMonth);
        if (canWriteAppData()
            && refreshHanaponBoxMonthCarryover(hanaponBoxCurrentYear, hanaponBoxCurrentMonth, hanaponBoxActiveCompany)) {
            saveHanaponBoxData(false);
        }
        renderHanaponBox();
    };

    yearSelect.addEventListener('change', update);
    monthSelect.addEventListener('change', update);
    previousButton?.addEventListener('click', () => {
        let year = parseInt(yearSelect.value, 10);
        let month = parseInt(monthSelect.value, 10) - 1;
        if (month < 1) { month = 12; year--; }
        if (year < 2024) return;
        yearSelect.value = year;
        monthSelect.value = month;
        update();
    });
    nextButton?.addEventListener('click', () => {
        let year = parseInt(yearSelect.value, 10);
        let month = parseInt(monthSelect.value, 10) + 1;
        if (month > 12) { month = 1; year++; }
        if (year > 2100) return;
        yearSelect.value = year;
        monthSelect.value = month;
        update();
    });
}

function saveHanaponBoxData(triggerHistory = true) {
    if (!canWriteAppData()) return false;
    hanaponBoxAllData = normalizeHanaponBoxData(hanaponBoxAllData);
    safeLocalStorageSetItem(HANAPON_BOX_STORAGE_KEY, JSON.stringify(hanaponBoxAllData));
    scheduleDailyBackupRefresh();
    if (triggerHistory) triggerHistorySave();

    if (database && hanaponBoxDataSync && Object.keys(hanaponBoxAllData).length > 0) {
        hanaponBoxDataSync.save(hanaponBoxAllData, { automatic: !triggerHistory });
        const status = document.getElementById('saveStatusHanaponBox');
        if (status) {
            status.textContent = '保存しました ' + new Date().toLocaleTimeString();
            setTimeout(() => { status.textContent = ''; }, 3000);
        }
    }
    return true;
}

function handleHanaponBoxInput(event) {
    const target = event.target;
    if (!target.classList.contains('hanapon-box-input')) return;

    const inputYear = hanaponBoxCurrentYear;
    const inputMonth = hanaponBoxCurrentMonth;
    const inputCompany = hanaponBoxActiveCompany;
    const key = `${inputYear}-${inputMonth}`;
    ensureHanaponBoxMonth(inputYear, inputMonth, false);
    const monthData = hanaponBoxAllData[key];
    const companyData = monthData?.[inputCompany];
    const typeData = companyData?.[target.dataset.type];
    if (!typeData) return;

    const parsed = target.value.trim() === '' ? 0 : parseInt(target.value, 10);
    if (Number.isNaN(parsed)) return;

    const field = target.dataset.field;
    if (field === 'carryover') {
        typeData.carryover = parsed;
        markSyncUpdated(typeData);
    } else {
        const day = target.dataset.day;
        if (!field || !day) return;
        if (!typeData.days) typeData.days = {};
        if (!typeData.days[day]) typeData.days[day] = {};
        typeData.days[day][field] = parsed;
        markSyncUpdated(typeData.days[day]);
    }

    if (inputCompany === HANAPON_BOX_LEGACY_COMPANY_KEY) {
        syncHanaponBoxLegacyMonth(monthData);
    }

    // Preserve the edit locally and in SharedSync before waiting to calculate
    // future-month carryover values.
    safeLocalStorageSetItem(HANAPON_BOX_STORAGE_KEY, JSON.stringify(hanaponBoxAllData));
    scheduleDailyBackupRefresh();
    triggerHistorySave();
    if (hanaponBoxDataSync) hanaponBoxDataSync.save(hanaponBoxAllData);

    hanaponBoxPendingSaveContext = {
        year: inputYear,
        month: inputMonth,
        company: inputCompany
    };
    clearTimeout(hanaponBoxSaveTimer);
    hanaponBoxSaveTimer = setTimeout(flushHanaponBoxPendingSave, 500);
}

function flushHanaponBoxPendingSave() {
    const context = hanaponBoxPendingSaveContext;
    if (!context) return;

    clearTimeout(hanaponBoxSaveTimer);
    hanaponBoxSaveTimer = null;
    hanaponBoxPendingSaveContext = null;
    propagateHanaponBoxCarryover(context.year, context.month, context.company);
    saveHanaponBoxData();
    if (hanaponBoxDataSync) hanaponBoxDataSync.flush();
}

function renderHanaponBox() {
    ensureHanaponBoxMonth(hanaponBoxCurrentYear, hanaponBoxCurrentMonth, false);
    const key = `${hanaponBoxCurrentYear}-${hanaponBoxCurrentMonth}`;
    const monthData = hanaponBoxAllData[key];
    const companyData = monthData?.[hanaponBoxActiveCompany]
        || monthData?.[HANAPON_BOX_LEGACY_COMPANY_KEY];
    const head = document.getElementById('hanaponBoxHead');
    const body = document.getElementById('hanaponBoxBody');
    const foot = document.getElementById('hanaponBoxFoot');
    if (!monthData || !companyData || !head || !body || !foot) return;
    document.querySelectorAll('#hanaponBoxCompanyTabs [data-company]').forEach(button => {
        const isActive = button.dataset.company === hanaponBoxActiveCompany;
        button.classList.toggle('active', isActive);
        button.setAttribute('aria-selected', String(isActive));
    });

    let mainHeader = '<tr class="header-main-stock"><th rowspan="2" class="date-col-stock">日付</th>';
    let subHeader = '<tr class="header-sub-stock">';
    HANAPON_BOX_TYPES.forEach(type => {
        mainHeader += `<th colspan="3" class="group-film-stock" style="background: ${type.bg}; color: ${type.color}; border: 1px solid var(--border);">${type.name}</th>`;
        subHeader += '<th class="sub-film-stock">入荷</th>';
        subHeader += '<th class="sub-film-stock">使用数</th><th class="sub-film-stock remaining-stock">残数</th>';
    });
    head.innerHTML = mainHeader + '</tr>' + subHeader + '</tr>';

    let carryRow = '<tr class="carryover-row" style="background: rgba(var(--primary-rgb), 0.05);"><td style="font-weight:700; padding:0.5rem; white-space:nowrap; border:1px solid var(--border);"><span class="carryover-text-desktop">前月繰越</span><span class="carryover-text-mobile">繰越</span></td>';
    HANAPON_BOX_TYPES.forEach(type => {
        const typeData = companyData[type.key] || { carryover: 0, days: {} };
        const carry = parseInt(typeData.carryover, 10) || 0;
        carryRow += '<td style="border:1px solid var(--border);"></td>';
        carryRow += '<td style="border:1px solid var(--border);"></td>';
        carryRow += `<td class="remaining-stock" style="border:1px solid var(--border);"><input type="number" min="0" class="hanapon-box-input carry-input" data-type="${type.key}" data-field="carryover" value="${carry}" style="width:90%; background:transparent; border:none; font-weight:800; color:var(--primary); text-align:center; padding:2px;"></td>`;
    });
    carryRow += '</tr>';

    const daysInMonth = new Date(hanaponBoxCurrentYear, hanaponBoxCurrentMonth, 0).getDate();
    const weekdayLabels = ['日', '月', '火', '水', '木', '金', '土'];
    const todayStr = getTodayDateValue();
    let rows = '';

    for (let day = 1; day <= daysInMonth; day++) {
        const dateObj = new Date(hanaponBoxCurrentYear, hanaponBoxCurrentMonth - 1, day);
        const dateStr = `${hanaponBoxCurrentYear}-${String(hanaponBoxCurrentMonth).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isHoliday = isRollHoliday(hanaponBoxCurrentYear, hanaponBoxCurrentMonth, day);
        const isToday = dateStr === todayStr;
        let rowClass = '';
        if (isToday) rowClass = 'sliver-row-today';
        else if (isHoliday) rowClass = 'weekend-holiday';
        else if (dateObj.getDay() === 0) rowClass = 'weekend-sun';
        else if (dateObj.getDay() === 6) rowClass = 'weekend-sat';

        rows += `<tr class="${rowClass}"><td class="date-cell" style="border:1px solid var(--border);"><div class="date-desktop">${hanaponBoxCurrentMonth}/${day}(${weekdayLabels[dateObj.getDay()]})</div><div class="date-mobile"><div class="date-num">${day}</div><div class="day-name">${weekdayLabels[dateObj.getDay()]}</div></div></td>`;
        HANAPON_BOX_TYPES.forEach(type => {
            const typeData = companyData[type.key] || { carryover: 0, days: {} };
            const dayData = typeData.days?.[day] || {};
            const incoming = dayData.incoming || '';
            const usage = dayData.usage || '';
            const balance = calculateHanaponBoxEndBalance(typeData, hanaponBoxCurrentYear, hanaponBoxCurrentMonth, day);
            rows += `<td style="border:1px solid var(--border); padding:0.25rem;"><input type="number" min="0" class="hanapon-box-input stock-input" data-type="${type.key}" data-field="incoming" data-day="${day}" value="${incoming}" style="width:100%; border:none; padding:4px; text-align:center;"></td>`;
            rows += `<td style="border:1px solid var(--border); padding:0.25rem;"><input type="number" min="0" class="hanapon-box-input stock-input" data-type="${type.key}" data-field="usage" data-day="${day}" value="${usage}" style="width:100%; border:none; padding:4px; text-align:center;"></td>`;
            rows += `<td class="remaining-stock ${balance < STOCK_LOW_THRESHOLD ? 'low-stock' : ''}" style="border:1px solid var(--border);">${balance}</td>`;
        });
        rows += '</tr>';
    }
    body.innerHTML = carryRow + rows;

    let footer = '<tr><td style="font-weight:700; border:1px solid var(--border); text-align:center;">月末残</td>';
    HANAPON_BOX_TYPES.forEach(type => {
        const typeData = companyData[type.key] || { carryover: 0, days: {} };
        const balance = calculateHanaponBoxEndBalance(typeData, hanaponBoxCurrentYear, hanaponBoxCurrentMonth);
        footer += `<td style="border:1px solid var(--border);"></td><td style="border:1px solid var(--border);"></td><td class="remaining-stock" style="font-weight:800; border:1px solid var(--border); background:rgba(var(--primary-rgb), 0.05);">${balance}</td>`;
    });
    foot.innerHTML = footer + '</tr>';

    body.querySelectorAll('.hanapon-box-input').forEach(input => {
        input.addEventListener('input', handleHanaponBoxInput);
        input.addEventListener('change', renderHanaponBox);
        input.addEventListener('blur', flushHanaponBoxPendingSave);
    });
}

function propagateHanaponBoxCarryover(year, month, companyKey = hanaponBoxActiveCompany) {
    if (!HANAPON_BOX_COMPANIES.some(company => company.key === companyKey)) {
        companyKey = HANAPON_BOX_LEGACY_COMPANY_KEY;
    }

    let currentYear = parseInt(year, 10);
    let currentMonth = parseInt(month, 10);
    let changed = false;

    for (let index = 0; index < 24; index++) {
        const currentKey = `${currentYear}-${currentMonth}`;
        const currentData = hanaponBoxAllData[currentKey];
        const currentCompanyData = currentData?.[companyKey];
        if (!isHanaponBoxObject(currentData) || !isHanaponBoxObject(currentCompanyData)) break;

        let nextMonth = currentMonth + 1;
        let nextYear = currentYear;
        if (nextMonth > 12) { nextMonth = 1; nextYear++; }
        const nextKey = `${nextYear}-${nextMonth}`;
        const nextData = hanaponBoxAllData[nextKey];
        const nextCompanyData = nextData?.[companyKey];
        if (!isHanaponBoxObject(nextData) || !isHanaponBoxObject(nextCompanyData)) break;

        HANAPON_BOX_TYPES.forEach(type => {
            const currentType = currentCompanyData[type.key];
            const nextType = nextCompanyData[type.key];
            if (!currentType || !nextType) return;
            const nextCarry = calculateHanaponBoxEndBalance(currentType, currentYear, currentMonth);
            if (nextType.carryover !== nextCarry) {
                nextType.carryover = nextCarry;
                changed = true;
            }
        });

        if (companyKey === HANAPON_BOX_LEGACY_COMPANY_KEY) {
            syncHanaponBoxLegacyMonth(currentData);
            syncHanaponBoxLegacyMonth(nextData);
        }

        currentYear = nextYear;
        currentMonth = nextMonth;
    }

    if (changed) {
        saveHanaponBoxData(false);
    }
}

// ==========================================
// ========== Shift Table Management ========
// ==========================================

const shiftFirebaseConfig = {
    apiKey: "AIzaSyBHw9a4RSsGXUV4LK93cX4nfyDSLibeiH8",
    authDomain: "shift-table-427cd.firebaseapp.com",
    databaseURL: "https://shift-table-427cd-default-rtdb.asia-southeast1.firebasedatabase.app",
    projectId: "shift-table-427cd",
    storageBucket: "shift-table-427cd.firebasestorage.app",
    messagingSenderId: "331317417060",
    appId: "1:331317417060:web:0af3960ebe56ff0ea3b71"
};

const SHIFT_SECRET_PATH = "shift-ontmi-7709-table-17493";

const SHIFT_DEFAULT_ROTATION = ["滝沢", "臼井", "村田", "今枝", "大竹", "西岡"];
let shiftRotationOrder = [...SHIFT_DEFAULT_ROTATION];

const SHIFT_DEFAULT_NAMES = ["西岡", "滝沢", "大竹", "臼井", "村田", "今枝"];
let shiftNames = [...SHIFT_DEFAULT_NAMES];
let shiftOverrides = {};
let shiftRotationRules = {};
let shiftOffWeeks = {};
let shiftHourSettings = {};
let shiftUpdatedAt = 0;

let shiftBaseDate = new Date("2026-03-30");

let shiftDatabaseRef = null;
let shiftDataSync = null;

// Initialize Shift Firebase in a separate app instance to avoid conflicts
try {
    SharedSync.prepareFirebaseConnection?.(shiftFirebaseConfig);
    const shiftApp = firebase.initializeApp(shiftFirebaseConfig, 'shiftApp');
    const shiftDb = shiftApp.database();
    shiftDataSync = SharedSync.createPathSync({
        database: SharedSync.guardDatabase(shiftDb),
        path: 'shift_data/' + SHIFT_SECRET_PATH,
        viewSelector: '#shift-view-container',
        emptyValue: {},
        pendingStorageKey: 'shift_data_' + SHIFT_SECRET_PATH + '_pending_sync',
        serverSnapshotStorageKey: 'shift_data_' + SHIFT_SECRET_PATH + '_server_snapshot',
        getLocal: shiftLocalData,
        setLocal: value => {
            if (Array.isArray(value.members)) shiftNames = value.members;
            if (Array.isArray(value.rotation_order)) shiftRotationOrder = value.rotation_order;
            if (value.base_date) shiftBaseDate = new Date(value.base_date);
            shiftRotationRules = value.rotation_rules && typeof value.rotation_rules === 'object' ? value.rotation_rules : {};
            shiftOverrides = value.overrides && typeof value.overrides === 'object' ? value.overrides : {};
            shiftOffWeeks = value.off_weeks && typeof value.off_weeks === 'object' ? value.off_weeks : {};
            const hours = value.shift_hours;
            shiftHourSettings = hours && typeof hours === 'object' && !Array.isArray(hours) ? hours : {};
            shiftUpdatedAt = Number(value._syncUpdatedAt) || 0;
        },
        onRemote: (value, meta) => {
            if (!SharedSync.canRenderView('#shift-view-container', meta)) return;
            if (document.getElementById('shift-view-container')?.style.display === 'block') shiftRenderMembers();
        }
    });
} catch (e) {
    console.error('Shift Firebase initialization failed.', e);
}

function shiftLocalData() {
    return {
        members: shiftNames,
        rotation_order: shiftRotationOrder,
        base_date: shiftBaseDate.toISOString().split('T')[0],
        rotation_rules: shiftRotationRules,
        overrides: shiftOverrides,
        ...(Object.keys(shiftOffWeeks).length ? { off_weeks: shiftOffWeeks } : {}),
        ...(Object.keys(shiftHourSettings).length ? { shift_hours: shiftHourSettings } : {}),
        _syncUpdatedAt: shiftUpdatedAt
    };
}

function shiftSaveAllData() {
    if (!canWriteAppData() || !shiftDataSync) return false;
    shiftUpdatedAt = Date.now();
    return shiftDataSync.save(shiftLocalData());
}

function shiftUpdateRotationOrder() {
    ShiftRotation.openOrderPreview({
        getLocal: shiftLocalData, sync: shiftDataSync, canWrite: canWriteAppData,
        onApply: rules => {
            shiftRotationRules = rules;
            shiftSaveAllData();
            shiftGenerateTable();
        }
    });
}
window.shiftUpdateRotationOrder = shiftUpdateRotationOrder;

function shiftSetWeekOff(weekId, input) {
    if (!canWriteAppData() || !shiftDataSync?.isReady() || shiftDataSync.isPaused()) {
        input.checked = !input.checked;
        alert('シフト表の読み込み・保存が終わってから、もう一度お試しください。');
        return;
    }
    const next = ShiftRotation.planWeekOffChange(shiftOffWeeks, weekId, input.checked);
    if (!next) return;
    const restoreFocus = input.matches(':focus-visible');
    shiftOffWeeks = next;
    shiftSaveAllData();
    shiftGenerateTable();
    if (restoreFocus) document.getElementById(`shift-week-off-${weekId}`)?.focus({ preventScroll: true });
}
window.shiftSetWeekOff = shiftSetWeekOff;

let shiftDraggedElement = null;
let shiftDraggedIndex = null;

function shiftRenderMembers() {
    const list = document.getElementById('shift-member-list');
    if (!list) return;
    ShiftHours.renderEditors({
        getSettings: () => shiftHourSettings,
        canEdit: () => canWriteAppData() && shiftDataSync?.isReady() && !shiftDataSync.isPaused(),
        onChange: next => {
            shiftHourSettings = next;
            shiftSaveAllData();
        }
    });
    const input = document.getElementById('shift-rotation-start');
    ShiftRotation.setupStartCalendar(input);
    ShiftRotation.setupModePicker(input, () => shiftRotationRules);
    list.innerHTML = shiftNames.map((name, index) => `
        <div class="shift-member-chip" draggable="true" data-index="${index}">
            <span class="shift-drag-handle">☰</span>
            ${SharedSync.escapeHtml(name)}
            <span class="shift-delete-btn" onclick="shiftDeleteMember(${index})">×</span>
        </div>
    `).join('');

    shiftSetupDragAndDrop();
    shiftGenerateTable();
}
window.shiftRenderMembers = shiftRenderMembers;

function shiftSetupDragAndDrop() {
    const chips = document.querySelectorAll('.shift-member-chip');

    chips.forEach(chip => {
        chip.addEventListener('dragstart', shiftHandleDragStart);
        chip.addEventListener('dragend', shiftHandleDragEnd);
        chip.addEventListener('dragover', shiftHandleDragOver);
        chip.addEventListener('drop', shiftHandleDrop);
        chip.addEventListener('dragenter', shiftHandleDragEnter);
        chip.addEventListener('dragleave', shiftHandleDragLeave);
    });
}

function shiftHandleDragStart(e) {
    shiftDraggedElement = this;
    shiftDraggedIndex = parseInt(this.dataset.index);
    this.classList.add('dragging');
    e.dataTransfer.effectAllowed = 'move';
}

function shiftHandleDragEnd(e) {
    this.classList.remove('dragging');
    document.querySelectorAll('.shift-member-chip').forEach(chip => {
        chip.classList.remove('drag-over');
    });
}

function shiftHandleDragOver(e) {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
}

function shiftHandleDragEnter(e) {
    e.preventDefault();
    if (this !== shiftDraggedElement) {
        this.classList.add('drag-over');
    }
}

function shiftHandleDragLeave(e) {
    this.classList.remove('drag-over');
}

function shiftHandleDrop(e) {
    e.preventDefault();
    const targetIndex = parseInt(this.dataset.index);

    if (shiftDraggedIndex !== targetIndex) {
        const movedName = shiftNames.splice(shiftDraggedIndex, 1)[0];
        shiftNames.splice(targetIndex, 0, movedName);

        shiftSaveAllData();
        shiftRenderMembers();
    }

    this.classList.remove('drag-over');
}

function shiftAddMember() {
    const input = document.getElementById('shift-new-member-name');
    const name = input.value.trim();
    if (name && !shiftNames.includes(name)) {
        shiftNames.push(name);
        input.value = '';
        shiftSaveAllData();
        shiftRenderMembers();
    }
}
window.shiftAddMember = shiftAddMember;

function shiftDeleteMember(index) {
    if (shiftNames.length <= 2) {
        alert("シフト作成には最低2名のメンバーが必要です。");
        return;
    }
    if (confirm(`「${shiftNames[index]}」を削除しますか？`)) {
        shiftNames.splice(index, 1);
        shiftSaveAllData();
        shiftRenderMembers();
    }
}
window.shiftDeleteMember = shiftDeleteMember;

function shiftAssignments() {
    return ShiftRotation.create({
        members: shiftNames, rotationOrder: shiftRotationOrder,
        baseDate: shiftBaseDate, overrides: shiftOverrides, rotationRules: shiftRotationRules, offWeeks: shiftOffWeeks
    });
}

function shiftSaveRowState(weekId, field) {
    if (!canWriteAppData()) return;
    const tbody = document.getElementById('shift-tbody');
    const row = tbody?.querySelector(`tr[data-week-id="${weekId}"]`);
    if (!row) return;
    const ruleId = field === 'early' || field === 'late' ? shiftAssignments()(weekId).ruleId : null;
    const updated = ShiftRotation.readEdit(row, shiftOverrides[weekId], field, ruleId);
    if (!updated) return;
    shiftOverrides[weekId] = updated;
    shiftSaveAllData();
}
window.shiftSaveRowState = shiftSaveRowState;

function shiftGetMondayOfCurrentWeek(d) {
    const day = d.getDay();
    const diff = d.getDate() - day + (day === 0 ? -6 : 1);
    const monday = new Date(d.getFullYear(), d.getMonth(), diff);
    monday.setHours(0, 0, 0, 0);
    return monday;
}

function shiftFormatDate(date, isFirstRow) {
    const y = date.getFullYear();
    const m = date.getMonth() + 1;
    const d = date.getDate();
    const dayNames = ["日", "月", "火", "水", "木", "金", "土"];
    const day = dayNames[date.getDay()];
    if (m === 1 || (isFirstRow)) return `${y}/${m}/${d} (${day})`;
    return `${m}/${d} (${day})`;
}

function isJapaneseHoliday(date) {
    // Handle string date if passed (YYYY-MM-DD or similar) -> Convert to Date object
    if (typeof date === 'string') {
        const parts = date.split('-');
        if (parts.length === 3) {
            date = new Date(parts[0], parts[1] - 1, parts[2]);
        } else {
            date = new Date(date);
        }
    }
    const y = date.getFullYear();
    const m = date.getMonth() + 1;
    const d = date.getDate();
    const w = date.getDay();

    if (m === 1 && d === 1) return true;
    if (m === 2 && d === 11) return true;
    if (m === 2 && d === 23) return true;
    if (m === 4 && d === 29) return true;
    if (m === 5 && d === 3) return true;
    if (m === 5 && d === 4) return true;
    if (m === 5 && d === 5) return true;
    if (m === 8 && d === 11) return true;
    if (m === 11 && d === 3) return true;
    if (m === 11 && d === 23) return true;

    const springEquinox = Math.floor(20.8431 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
    const autumnEquinox = Math.floor(23.2488 + 0.242194 * (y - 1980) - Math.floor((y - 1980) / 4));
    if (m === 3 && d === springEquinox) return true;
    if (m === 9 && d === autumnEquinox) return true;

    const getNthMonday = (year, month, n) => {
        let count = 0;
        for (let day = 1; day <= 31; day++) {
            if (new Date(year, month - 1, day).getDay() === 1) {
                count++;
                if (count === n) return day;
            }
        }
        return 0;
    };

    if (m === 1 && d === getNthMonday(y, 1, 2)) return true;
    if (m === 7 && d === getNthMonday(y, 7, 3)) return true;
    if (m === 9 && d === getNthMonday(y, 9, 3)) return true;
    if (m === 10 && d === getNthMonday(y, 10, 2)) return true;

    if (w === 1) {
        const yesterday = new Date(y, m - 1, d - 1);
        if (yesterday.getDay() === 0 && isJapaneseHoliday(yesterday)) return true;
    }

    const keiroNoHi = getNthMonday(y, 9, 3);
    if (m === 9 && d === keiroNoHi + 1 && keiroNoHi !== 0 && autumnEquinox === keiroNoHi + 2) return true;

    return false;
}
window.isJapaneseHoliday = isJapaneseHoliday;

function shiftGenerateTable() {
    const tbody = document.getElementById('shift-tbody');
    if (!tbody) return;
    
    const today = new Date();
    const currentMonday = shiftGetMondayOfCurrentWeek(today);
    const assignmentsFor = shiftAssignments();

    let tableHTML = '';
    let startMonth = "";
    let endMonth = "";

    const nameOptions = (selectedName) => {
        const choices = selectedName && !shiftNames.includes(selectedName) ? [...shiftNames, selectedName] : shiftNames;
        return choices.map((name) =>
            `<option value="${SharedSync.escapeHtml(name)}" ${name === selectedName ? 'selected' : ''}>${SharedSync.escapeHtml(name)}</option>`
        ).join('');
    };

    for (let i = 0; i < 5; i++) {
        const weekStartDate = new Date(currentMonday);
        weekStartDate.setDate(currentMonday.getDate() + (i * 7));
        const weekId = weekStartDate.toISOString().split('T')[0];

        const displayWeekDate = new Date(weekStartDate);
        // Using renamed isJapaneseHoliday which handles Date/String properly
        if (isJapaneseHoliday(displayWeekDate)) {
            displayWeekDate.setDate(displayWeekDate.getDate() + 1);
        }

        const rowData = {
            date: shiftFormatDate(displayWeekDate, i === 0) + " 〜",
            notes: "",
            ...shiftOverrides[weekId],
            ...assignmentsFor(weekId)
        };

        if (i === 0) startMonth = (displayWeekDate.getMonth() + 1) + "月";
        if (i === 4) endMonth = (displayWeekDate.getMonth() + 1) + "月";

        tableHTML += `
            <tr data-week-id="${weekId}">
                <td>
                    <input type="text" class="shift-editable-date" data-shift-field="date" value="${SharedSync.escapeHtml(rowData.date)}" oninput="shiftSaveRowState('${weekId}', 'date')">
                    <label class="shift-week-off">
                        <input type="checkbox" id="shift-week-off-${weekId}" ${rowData.off ? 'checked' : ''} onchange="shiftSetWeekOff('${weekId}', this)">
                        <span>早番・遅番なし</span>
                    </label>
                </td>
                <td class="shift-assignment" data-shift-label="早番">
                    <span class="shift-badge-early${rowData.off ? ' shift-badge-off' : ''}">
                        ${rowData.off ? '<span>なし</span>' : `<select class="shift-name-select" data-shift-field="early" aria-label="早番" onchange="shiftSaveRowState('${weekId}', 'early')">
                            ${nameOptions(rowData.early)}
                        </select>`}
                    </span>
                </td>
                <td class="shift-assignment" data-shift-label="遅番">
                    <span class="shift-badge-late${rowData.off ? ' shift-badge-off' : ''}">
                        ${rowData.off ? '<span>なし</span>' : `<select class="shift-name-select" data-shift-field="late" aria-label="遅番" onchange="shiftSaveRowState('${weekId}', 'late')">
                            ${nameOptions(rowData.late)}
                        </select>`}
                    </span>
                </td>
                <td class="shift-notes">
                    <input type="text" class="shift-notes-input" data-shift-field="notes" aria-label="備考" placeholder="備考を入力..." value="${SharedSync.escapeHtml(rowData.notes)}" oninput="shiftSaveRowState('${weekId}', 'notes')">
                </td>
            </tr>
        `;
    }

    tbody.innerHTML = tableHTML;
    const mainTitle = document.getElementById('shift-main-title');
    if (mainTitle) {
        mainTitle.innerText = `${startMonth} 〜 ${endMonth} シフト表`;
    }
}
window.shiftGenerateTable = shiftGenerateTable;

// ==========================================
// ====== Project Board Management ==========
// ==========================================

let boardsData = []; // Array of board (project) objects
let currentBoardId = null;
let currentAssigneeFilter = 'all';
let isFirstBoardLoad = true;
let projectDataSync = null;

const BOARDS_STORAGE_KEY = 'nippo_boards_data';

function normalizeProjectBoards(value) {
    const list = Array.isArray(value)
        ? SharedSync.cloneValue(value)
        : Object.values(value && typeof value === 'object' ? value : {});
    return list.filter(board => board && typeof board === 'object').map(board => {
        board.columns = Array.isArray(board.columns) ? board.columns.filter(Boolean) : [];
        board.columns.forEach(column => {
            column.tasks = Array.isArray(column.tasks) ? column.tasks.filter(Boolean) : [];
            column.tasks.forEach(task => {
                task.comments = Array.isArray(task.comments) ? task.comments.filter(Boolean) : [];
            });
        });
        return board;
    });
}

function initProjectManagement() {
    // 1. ローカルストレージからの読み込み（確実なデータ復旧）
    const localData = safeLocalStorageGetItem(BOARDS_STORAGE_KEY);
    if (localData) {
        try {
            boardsData = normalizeProjectBoards(JSON.parse(localData));
            if (boardsData.length > 0 && !currentBoardId) {
                currentBoardId = boardsData[0].id;
            }
            renderBoard();
        } catch(e) {
            console.error("Local storage parsing error", e);
        }
    }

    if (!database || !window.SharedSync) return;

    projectDataSync = SharedSync.createPathSync({
        database,
        path: PROJECT_DB_PATH,
        viewSelector: '#project-view-container, #projectModalOverlay, #taskCommentModalOverlay',
        emptyValue: [],
        normalize: normalizeProjectBoards,
        pendingStorageKey: BOARDS_STORAGE_KEY + '_pending_sync',
        mergeInitial: true,
        serverSnapshotStorageKey: BOARDS_STORAGE_KEY + '_server_snapshot',
        getLocal: () => boardsData,
        setLocal: value => {
            boardsData = normalizeProjectBoards(value);
            safeLocalStorageSetItem(BOARDS_STORAGE_KEY, JSON.stringify(boardsData));
            scheduleDailyBackupRefresh();
        },
        onRemote: (value, meta) => {
            if (boardsData.length > 0 && !currentBoardId) currentBoardId = boardsData[0].id;
            if (SharedSync.canRenderView('#project-view-container, #projectModalOverlay, #taskCommentModalOverlay', meta)) renderBoard();
            if (typeof currentCommentTaskInfo !== 'undefined' && currentCommentTaskInfo) {
                const board = getCurrentBoard();
                const column = board && board.columns.find(col => col.id === currentCommentTaskInfo.colId);
                const task = column && column.tasks.find(item => item.id === currentCommentTaskInfo.taskId);
                if (task) renderTaskCommentsList(task.comments || []);
            }
        }
    });
}

function saveBoardsToFirebase() {
    if (!canWriteAppData()) return false;
    // 保存前にデータを正規化（null穴を除去）
    boardsData = boardsData.filter(b => b !== null && b !== undefined);
    boardsData.forEach(board => {
        if (board.columns) {
            board.columns = board.columns.filter(c => c !== null && c !== undefined);
            board.columns.forEach(col => {
                if (col.tasks) {
                    col.tasks = col.tasks.filter(t => t !== null && t !== undefined);
                    col.tasks.forEach(task => {
                        if (task.comments) {
                            task.comments = task.comments.filter(c => c !== null && c !== undefined);
                        }
                    });
                }
            });
        }
    });

    // 必ずローカルストレージにも保存してデータ消失を防ぐ
    safeLocalStorageSetItem(BOARDS_STORAGE_KEY, JSON.stringify(boardsData));
                scheduleDailyBackupRefresh();
    triggerHistorySave();

    if (database) {
        // 空データ保護
        if (!boardsData || boardsData.length === 0) {
            console.warn('BLOCKED: Attempted to save empty boardsData to Firebase');
            return;
        }
        if (projectDataSync) projectDataSync.save(boardsData);
    }
}

function getCurrentBoard() {
    return boardsData.find(b => b.id === currentBoardId) || null;
}

function markProjectItemUpdated(item, updatedAt = Date.now()) {
    if (item && typeof item === 'object') item._syncUpdatedAt = updatedAt;
    return updatedAt;
}

// ---- Board (Project) CRUD ----

window.createNewBoard = function() {
    const name = prompt('新しいプロジェクト名を入力してください:');
    if (!name || !name.trim()) return;

    const newBoard = {
        id: Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9),
        name: name.trim(),
        columns: [
            { id: 'col-' + Date.now() + '-1', title: '', tasks: [], _syncUpdatedAt: Date.now() }
        ],
        _syncUpdatedAt: Date.now()
    };

    boardsData.push(newBoard);
    currentBoardId = newBoard.id;
    saveBoardsToFirebase();
    renderBoard();
};

window.deleteBoard = function(boardId) {
    if (!confirm('このプロジェクトを削除してもよろしいですか？\nすべてのカラムとタスクも削除されます。')) return;
    boardsData = boardsData.filter(b => b.id !== boardId);
    if (currentBoardId === boardId) {
        currentBoardId = boardsData.length > 0 ? boardsData[0].id : null;
    }
    saveBoardsToFirebase();
    renderBoard();
};

// ---- Project List Modal ----

window.showProjectListModal = function() {
    renderProjectList();
    document.getElementById('projectListModalOverlay').classList.add('show');
};

window.hideProjectListModal = function() {
    document.getElementById('projectListModalOverlay').classList.remove('show');
};

function renderProjectList() {
    const container = document.getElementById('projectListContainer');
    if (!container) return;

    if (boardsData.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #64748b; margin-top: 2rem;">プロジェクトがありません</p>';
        return;
    }

    let html = '';
    boardsData.forEach(board => {
        let totalTasks = 0;
        let completedTasks = 0;
        
        if (board.columns) {
            board.columns.forEach(col => {
                if (col.tasks) {
                    totalTasks += col.tasks.length;
                    completedTasks += col.tasks.filter(t => t.status === 'completed').length;
                }
            });
        }
        
        const isActive = board.id === currentBoardId;
        const activeClass = isActive ? 'active' : '';
        
        html += `
            <div class="project-list-card ${activeClass}" onclick="switchBoardFromList('${board.id}')">
                <div class="project-list-info">
                    <h4>${board.name} ${isActive ? '<span style="font-size:0.75rem; color:var(--primary); background:#e0e7ff; padding:2px 6px; border-radius:4px; margin-left:8px; vertical-align:middle;">編集中</span>' : ''}</h4>
                    <p>全 ${totalTasks} タスク / 完了 ${completedTasks} タスク</p>
                </div>
                <div class="project-list-actions">
                    <button onclick="event.stopPropagation(); editBoardName('${board.id}')" title="名前を変更" style="color: #3b82f6;">✏️</button>
                    <button onclick="event.stopPropagation(); deleteBoardFromList('${board.id}')" title="プロジェクトを削除">🗑️</button>
                </div>
            </div>
        `;
    });
    container.innerHTML = html;
}

window.switchBoardFromList = function(boardId) {
    selectBoard(boardId);
    hideProjectListModal();
};

window.deleteBoardFromList = function(boardId) {
    if (!confirm('このプロジェクトを削除してもよろしいですか？\nすべてのカラムとタスクも削除されます。')) return;
    boardsData = boardsData.filter(b => b.id !== boardId);
    if (currentBoardId === boardId) {
        currentBoardId = boardsData.length > 0 ? boardsData[0].id : null;
    }
    saveBoardsToFirebase();
    renderBoard();
    renderProjectList();
};

window.editBoardName = function(boardId) {
    const board = boardsData.find(b => b.id === boardId);
    if (!board) return;
    
    const newName = prompt('プロジェクトの新しい名前を入力してください:', board.name);
    if (newName && newName.trim() !== '' && newName.trim() !== board.name) {
        board.name = newName.trim();
        markProjectItemUpdated(board);
        saveBoardsToFirebase();
        renderBoard();
        renderProjectList();
    }
};

// ---- Search / Dropdown ----

window.showBoardDropdown = function() {
    const dd = document.getElementById('boardDropdown');
    if (dd) {
        populateBoardDropdown('');
        dd.style.display = 'block';
    }
};

window.hideBoardDropdown = function() {
    setTimeout(() => {
        const dd = document.getElementById('boardDropdown');
        if (dd) dd.style.display = 'none';
    }, 200);
};

window.filterBoards = function() {
    const input = document.getElementById('boardSearchInput');
    const query = input ? input.value.trim() : '';
    populateBoardDropdown(query);
    const dd = document.getElementById('boardDropdown');
    if (dd) dd.style.display = 'block';
};

function populateBoardDropdown(query) {
    const dd = document.getElementById('boardDropdown');
    if (!dd) return;

    const filtered = boardsData.filter(b =>
        b.name.toLowerCase().includes(query.toLowerCase())
    );

    if (filtered.length === 0) {
        dd.innerHTML = '<div class="board-dropdown-item" style="color: #94a3b8; cursor: default;">プロジェクトが見つかりません</div>';
        return;
    }

    dd.innerHTML = filtered.map(b => `
        <div class="board-dropdown-item" style="${b.id === currentBoardId ? 'font-weight:bold; color:#3b82f6;' : ''}" onclick="selectBoard('${b.id}')">
            ${b.name}
        </div>
    `).join('');
}

window.selectBoard = function(boardId) {
    currentBoardId = boardId;
    currentAssigneeFilter = 'all';
    const input = document.getElementById('boardSearchInput');
    if (input) input.value = '';
    const dd = document.getElementById('boardDropdown');
    if (dd) dd.style.display = 'none';
    renderBoard();
};

// ---- Column CRUD ----

window.addColumn = function() {
    const board = getCurrentBoard();
    if (!board) return;

    let nextColorIndex = 0;
    if (board.columns && board.columns.length > 0) {
        const lastCol = board.columns[board.columns.length - 1];
        const lastColor = lastCol.colorIndex !== undefined ? lastCol.colorIndex : (board.columns.length - 1);
        nextColorIndex = (lastColor + 1) % 6;
    }

    const newCol = {
        id: 'col-' + Date.now() + '-' + Math.random().toString(36).substr(2, 5),
        title: '新しいカラム',
        tasks: [],
        colorIndex: nextColorIndex,
        _syncUpdatedAt: Date.now()
    };
    board.columns.push(newCol);
    saveBoardsToFirebase();
    renderBoard();
};

window.deleteColumn = function(colId) {
    const board = getCurrentBoard();
    if (!board) return;
    const col = board.columns.find(c => c.id === colId);
    const taskCount = col && col.tasks ? col.tasks.length : 0;
    
    if (taskCount > 0) {
        if (!confirm(`このカラムには ${taskCount} 件のタスクがあります。削除してもよろしいですか？`)) {
            return;
        }
    }
    
    board.columns = board.columns.filter(c => c.id !== colId);
    saveBoardsToFirebase();
    renderBoard();
};

window.onColumnTitleChange = function(colId, newTitle) {
    const board = getCurrentBoard();
    if (!board) return;
    const col = board.columns.find(c => c.id === colId);
    if (col && col.title !== newTitle) {
        col.title = newTitle;
        markProjectItemUpdated(col);
        saveBoardsToFirebase();
    }
};

// ---- Task CRUD ----

window.showProjectModal = function(columnId) {
    document.getElementById('project-form').reset();
    document.getElementById('task-id').value = '';
    document.getElementById('task-column-id').value = columnId || '';
    document.getElementById('projectModalTitle').innerText = '新規タスク追加';
    document.getElementById('projectModalOverlay').classList.add('show');
};

window.hideProjectModal = function() {
    document.getElementById('projectModalOverlay').classList.remove('show');
};

window.editTask = function(colId, taskId) {
    const board = getCurrentBoard();
    if (!board) return;
    const col = board.columns.find(c => c.id === colId);
    if (!col) return;
    const task = col.tasks.find(t => t.id === taskId);
    if (!task) return;

    document.getElementById('task-id').value = task.id;
    document.getElementById('task-column-id').value = colId;
    document.getElementById('task-name').value = task.name || '';
    document.getElementById('task-description').value = task.description || '';
    document.getElementById('task-assignee').value = task.assignee || '';
    document.getElementById('task-status').value = task.status || 'not_started';

    document.getElementById('task-start-date').value = task.startDate || '';
    document.getElementById('task-start-date-picker').value = (task.startDate && !isNaN(new Date(task.startDate).getTime())) ? task.startDate : '';
    document.getElementById('task-due-date').value = task.dueDate || '';
    document.getElementById('task-due-date-picker').value = (task.dueDate && !isNaN(new Date(task.dueDate).getTime())) ? task.dueDate : '';

    document.getElementById('projectModalTitle').innerText = 'タスク編集';
    document.getElementById('projectModalOverlay').classList.add('show');
};

window.deleteTask = function(colId, taskId) {
    if (!confirm('このタスクを削除してもよろしいですか？')) return;
    const board = getCurrentBoard();
    if (!board) return;
    const col = board.columns.find(c => c.id === colId);
    if (!col) return;
    col.tasks = col.tasks.filter(t => t.id !== taskId);
    saveBoardsToFirebase();
    renderBoard();
};

window.handleTaskSubmit = function(e) {
    e.preventDefault();

    const board = getCurrentBoard();
    if (!board) {
        console.warn("No board found");
        return;
    }

    const taskId = document.getElementById('task-id').value;
    const columnId = document.getElementById('task-column-id').value;

    const taskObj = {
        name: document.getElementById('task-name').value.trim(),
        description: document.getElementById('task-description').value.trim(),
        assignee: document.getElementById('task-assignee').value.trim(),
        status: document.getElementById('task-status').value,
        startDate: document.getElementById('task-start-date').value,
        dueDate: document.getElementById('task-due-date').value,
        _syncUpdatedAt: Date.now()
    };

    const col = board.columns.find(c => c.id === columnId);
    if (!col) {
        console.warn("Column not found for id:", columnId);
        return;
    }

    // 古いデータ形式等で tasks 配列が存在しない場合のフェールセーフ
    if (!col.tasks) {
        col.tasks = [];
    }

    if (taskId) {
        // Edit existing
        const index = col.tasks.findIndex(t => t.id === taskId);
        if (index > -1) {
            col.tasks[index] = { ...col.tasks[index], ...taskObj };
        }
    } else {
        // Add new
        taskObj.id = Date.now().toString() + '-' + Math.random().toString(36).substr(2, 9);
        col.tasks.push(taskObj);
    }

    try {
        saveBoardsToFirebase();
        renderBoard();
        hideProjectModal();
    } catch (err) {
        console.error("Error saving task:", err);
    }
};

// ---- Drag & Drop ----

let draggedTaskId = null;
let draggedFromColId = null;

window.kanbanDragStart = function(event, taskId, colId) {
    draggedTaskId = taskId;
    draggedFromColId = colId;
    event.target.classList.add('dragging');
    event.dataTransfer.setData('text/plain', taskId);
    event.dataTransfer.effectAllowed = 'move';
};

window.kanbanDragOver = function(event) {
    event.preventDefault();
    event.dataTransfer.dropEffect = 'move';
};

window.kanbanDrop = function(event, targetColId) {
    event.preventDefault();
    if (!draggedTaskId || !draggedFromColId) return;

    const board = getCurrentBoard();
    if (!board) return;

    if (draggedFromColId === targetColId) {
        draggedTaskId = null;
        draggedFromColId = null;
        return;
    }

    const srcCol = board.columns.find(c => c.id === draggedFromColId);
    const destCol = board.columns.find(c => c.id === targetColId);
    if (!srcCol || !destCol) return;

    const taskIndex = srcCol.tasks.findIndex(t => t.id === draggedTaskId);
    if (taskIndex === -1) return;

    const [task] = srcCol.tasks.splice(taskIndex, 1);
    destCol.tasks.push(task);

    saveBoardsToFirebase();
    renderBoard();

    draggedTaskId = null;
    draggedFromColId = null;
    document.querySelectorAll('.kanban-card.dragging').forEach(el => el.classList.remove('dragging'));
};

document.addEventListener('dragend', (e) => {
    if (e.target.classList && e.target.classList.contains('kanban-card')) {
        e.target.classList.remove('dragging');
    }
});

// ---- Render ----

function renderBoard() {
    const container = document.getElementById('kanban-board-container');
    if (!container) return;
    container.innerHTML = '';

    const board = getCurrentBoard();

    // Update current project title
    const titleEl = document.getElementById('boardCurrentTitle');
    if (titleEl) {
        titleEl.textContent = board ? board.name : '';
    }

    // Update search placeholder with current board name
    const searchInput = document.getElementById('boardSearchInput');
    if (searchInput && board) {
        const isMobile = window.innerWidth <= 768;
        searchInput.placeholder = isMobile ? '🔍 検索' : '🔍 ' + board.name + '（クリックで切り替え）';
    } else if (searchInput) {
        searchInput.placeholder = '🔍 プロジェクトを作成してください';
    }

    if (!board) {
        container.innerHTML = '<div style="text-align: center; padding: 4rem 2rem; color: #94a3b8; font-size: 1.1rem;">プロジェクトがありません。<br>「＋ 新規プロジェクト」からプロジェクトを作成してください。</div>';
        return;
    }

    // Render Assignee Filter Tabs
    const filterContainer = document.getElementById('assigneeFilterContainer');
    if (filterContainer) {
        filterContainer.innerHTML = '';
        if (board.columns) {
            const uniqueAssignees = new Set();
            let hasUnassignedTasks = false;
            board.columns.forEach(col => {
                if (col.tasks) {
                    col.tasks.forEach(task => {
                        if (task.assignee && task.assignee.trim()) {
                            uniqueAssignees.add(task.assignee.trim());
                        } else {
                            hasUnassignedTasks = true;
                        }
                    });
                }
            });

            // Validate current filter
            if (currentAssigneeFilter !== 'all') {
                if (currentAssigneeFilter === 'unassigned' && !hasUnassignedTasks) {
                    currentAssigneeFilter = 'all';
                } else if (currentAssigneeFilter !== 'unassigned' && !uniqueAssignees.has(currentAssigneeFilter)) {
                    currentAssigneeFilter = 'all';
                }
            }

            if (uniqueAssignees.size > 0 || hasUnassignedTasks) {
                // All tab
                const allTab = document.createElement('button');
                allTab.className = `assignee-tab${currentAssigneeFilter === 'all' ? ' active' : ''}`;
                allTab.textContent = 'すべて';
                allTab.onclick = () => {
                    currentAssigneeFilter = 'all';
                    renderBoard();
                };
                filterContainer.appendChild(allTab);

                // Assignee tabs
                uniqueAssignees.forEach(assignee => {
                    const tab = document.createElement('button');
                    tab.className = `assignee-tab${currentAssigneeFilter === assignee ? ' active' : ''}`;
                    tab.textContent = assignee;
                    tab.onclick = () => {
                        currentAssigneeFilter = assignee;
                        renderBoard();
                    };
                    filterContainer.appendChild(tab);
                });

                // Unassigned tab
                if (hasUnassignedTasks) {
                    const unassignedTab = document.createElement('button');
                    unassignedTab.className = `assignee-tab${currentAssigneeFilter === 'unassigned' ? ' active' : ''}`;
                    unassignedTab.textContent = '未設定';
                    unassignedTab.onclick = () => {
                        currentAssigneeFilter = 'unassigned';
                        renderBoard();
                    };
                    filterContainer.appendChild(unassignedTab);
                }
            }
        }
    }

    // Status color map
    const statusColors = {
        'not_started': '#94a3b8', // グレー
        'in_progress': '#3b82f6', // ブルー
        'on_hold':     '#f59e0b', // オレンジ
        'completed':   '#22c55e', // グリーン
        'awaiting_reply': '#a855f7' // パープル
    };
    const statusLabels = {
        'not_started': '未着手',
        'in_progress': '進行中',
        'on_hold':     '保留',
        'completed':   '完了',
        'awaiting_reply': '返答待ち'
    };

    // Render columns
    board.columns.forEach((col, colIndex) => {
        const colorIndex = col.colorIndex === undefined ? colIndex % 6 : col.colorIndex;
        const colorClass = 'col-color-' + (colorIndex % 6);
        const colEl = document.createElement('div');
        colEl.className = `kanban-column ${colorClass}`;
        colEl.setAttribute('ondragover', 'kanbanDragOver(event)');
        colEl.setAttribute('ondrop', `kanbanDrop(event, '${col.id}')`);

        // Filter tasks by assignee
        let filteredTasks = col.tasks || [];
        if (currentAssigneeFilter !== 'all') {
            filteredTasks = filteredTasks.filter(task => {
                if (currentAssigneeFilter === 'unassigned') {
                    return !task.assignee || !task.assignee.trim();
                } else {
                    return task.assignee && task.assignee.trim() === currentAssigneeFilter;
                }
            });
        }
        const taskCount = filteredTasks.length;

        colEl.innerHTML = `
            <div class="kanban-column-header">
                <div style="display: flex; align-items: center; gap: 0.25rem; flex: 1;">
                    <input type="text" class="kanban-column-title-input" value="${col.title}" placeholder="カラム名を入力" oninput="onColumnTitleChange('${col.id}', this.value)" onblur="onColumnTitleChange('${col.id}', this.value)" onkeydown="if(event.key==='Enter'){this.blur();}">
                    <span class="kanban-count">${taskCount}</span>
                </div>
                <button class="kanban-column-delete" onclick="deleteColumn('${col.id}')" title="カラムを削除">✕</button>
            </div>
            <button class="kanban-add-btn" onclick="showProjectModal('${col.id}')">＋ タスクを追加</button>
            <div class="kanban-cards" id="cards-${col.id}"></div>
        `;

        container.appendChild(colEl);

        // Render tasks
        const cardsContainer = colEl.querySelector(`#cards-${col.id}`);
        if (filteredTasks.length > 0) {
            filteredTasks.forEach(task => {
                const card = document.createElement('div');
                card.className = 'kanban-card';
                card.setAttribute('draggable', 'true');
                card.setAttribute('ondragstart', `kanbanDragStart(event, '${task.id}', '${col.id}')`);
                card.style.cursor = 'pointer';
                card.onclick = (e) => {
                    if (!e.target.closest('.kanban-card-delete') && !e.target.closest('.kanban-card-comments-btn')) {
                        editTask(col.id, task.id);
                    }
                };

                const dateText = (task.startDate || '') + (task.startDate && task.dueDate ? ' ~ ' : '') + (task.dueDate || '');
                const taskStatus = task.status || '';
                const statusColor = statusColors[taskStatus] || '';
                const statusLabel = statusLabels[taskStatus] || '';
                const descSnippet = task.description ? (task.description.length > 60 ? task.description.substring(0, 60) + '...' : task.description) : '';

                const statusDotHtml = statusColor ? `<span style="display:inline-block; width:8px; height:8px; border-radius:50%; background:${statusColor};"></span>` : `<span></span>`;
                const statusBadgeHtml = (statusColor && statusLabel) ? `
                    <div>
                        <span style="background-color: ${statusColor}; color: white; border-radius: 12px; padding: 0.15rem 0.6rem; font-size: 0.7rem; font-weight: bold;">${statusLabel}</span>
                    </div>
                ` : '';

                const commentCount = (task.comments && task.comments.length) ? task.comments.length : 0;
                const hasComments = commentCount > 0;
                const commentsBtnHtml = `
                    <button class="kanban-card-comments-btn ${hasComments ? 'has-comments' : ''}" onclick="event.stopPropagation(); showTaskComments('${col.id}', '${task.id}')" title="コメント">
                        💬 ${commentCount}
                    </button>
                `;

                card.innerHTML = `
                    <div class="kanban-card-header" style="align-items: center; margin-bottom: 0.5rem; justify-content: space-between;">
                        ${statusDotHtml}
                        <button class="kanban-card-delete" onclick="event.stopPropagation(); deleteTask('${col.id}', '${task.id}')" title="タスクを削除">✕</button>
                    </div>
                    <div class="kanban-card-title" style="margin-bottom: 0.5rem; color: #334155;">${task.name || '名称未設定'}</div>
                    ${descSnippet ? '<div style="font-size: 0.8rem; color: #64748b; margin-bottom: 0.5rem; line-height: 1.5; word-break: break-word;">' + descSnippet + '</div>' : ''}
                    <div style="font-size: 0.75rem; color: #94a3b8; line-height: 1.6; margin-bottom: 0.5rem;">
                        ${dateText ? '期間 : ' + dateText + '<br>' : ''}
                        ${task.assignee ? '担当 : ' + task.assignee : ''}
                    </div>
                    <div style="display: flex; justify-content: space-between; align-items: flex-end; margin-top: 0.5rem;">
                        ${commentsBtnHtml}
                        ${statusBadgeHtml}
                    </div>
                `;

                cardsContainer.appendChild(card);
            });
        }
    });

    // Add "＋ カラムを追加" button at the end
    const addColBtn = document.createElement('button');
    addColBtn.className = 'kanban-add-column-btn';
    addColBtn.textContent = '＋ カラムを追加';
    addColBtn.onclick = addColumn;
    container.appendChild(addColBtn);

}

function formatDateShort(dateString) {
    if (!dateString) return '-';
    const d = new Date(dateString);
    if (isNaN(d.getTime())) return '-';
    return `${d.getMonth() + 1}/${d.getDate()}`;
}


// ==== Task Comments ====
let currentCommentTaskInfo = null;

window.showTaskComments = function(colId, taskId) {
    const board = getCurrentBoard();
    if (!board) return;
    const col = board.columns.find(c => c.id === colId);
    if (!col) return;
    const task = col.tasks.find(t => t.id === taskId);
    if (!task) return;

    // 古いコメント（IDがないもの）にIDを付与する処理
    if (task.comments && task.comments.length > 0) {
        let needsSave = false;
        task.comments.forEach((c, idx) => {
            if (!c.id) {
                c.id = 'legacy-' + idx + '-' + Date.now();
                needsSave = true;
            }
        });
        if (needsSave) {
            saveBoardsToFirebase();
        }
    }

    currentCommentTaskInfo = { colId, taskId };

    const titleEl = document.getElementById('taskCommentModalTitle');
    if (titleEl) {
        titleEl.textContent = '💬 ' + (task.name || '名称未設定');
    }

    renderTaskCommentsList(task.comments || []);

    const submitBtn = document.getElementById('taskCommentSubmitBtn');
    if (submitBtn) {
        submitBtn.onclick = submitTaskComment;
    }
    
    const inputEl = document.getElementById('taskCommentInput');
    if (inputEl) {
        inputEl.value = '';
        inputEl.onkeydown = function(e) {
            if (e.key === 'Enter' && !e.shiftKey) {
                e.preventDefault();
                submitTaskComment();
            }
        };
    }

    document.getElementById('taskCommentModalOverlay').classList.add('show');
};

window.hideTaskComments = function() {
    const overlay = document.getElementById('taskCommentModalOverlay');
    if (overlay) overlay.classList.remove('show');
    currentCommentTaskInfo = null;
};

function renderTaskCommentsList(comments) {
    const container = document.getElementById('taskCommentListContainer');
    if (!container) return;
    
    if (!comments || comments.length === 0) {
        container.innerHTML = '<div style="text-align: center; color: #94a3b8; padding: 2rem 0; font-size: 0.9rem;">まだコメントはありません</div>';
        return;
    }

    let html = '';
    comments.forEach(c => {
        const dateObj = new Date(c.createdAt);
        const dateStr = !isNaN(dateObj.getTime()) ? 
            `${dateObj.getMonth() + 1}/${dateObj.getDate()} ${dateObj.getHours().toString().padStart(2, '0')}:${dateObj.getMinutes().toString().padStart(2, '0')}` : 
            '';
        
        html += `
            <div class="task-comment-item my-comment">
                <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.25rem;">
                    <div class="task-comment-meta" style="margin-bottom: 0;">${dateStr}</div>
                    <button class="task-comment-delete-btn" onclick="deleteTaskComment('${currentCommentTaskInfo.colId}', '${currentCommentTaskInfo.taskId}', '${c.id}')" title="コメントを削除">✕</button>
                </div>
                <div class="task-comment-text">${c.text.replace(/</g, "&lt;").replace(/>/g, "&gt;")}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
    
    setTimeout(() => {
        container.scrollTop = container.scrollHeight;
    }, 10);
}

window.deleteTaskComment = function(colId, taskId, commentId) {
    if (!confirm('このコメントを削除してもよろしいですか？')) return;
    
    const board = getCurrentBoard();
    if (!board) return;
    const col = board.columns.find(c => c.id === colId);
    if (!col) return;
    const task = col.tasks.find(t => t.id === taskId);
    if (!task || !task.comments) return;
    
    // 型の違い（数値と文字列）によるバグを防ぐため、String()でキャストして比較
    task.comments = task.comments.filter(c => String(c.id) !== String(commentId));
    
    saveBoardsToFirebase();
    renderBoard(); // Update the count on the card
    
    renderTaskCommentsList(task.comments);
};

window.submitTaskComment = function() {
    if (!currentCommentTaskInfo) return;
    
    const inputEl = document.getElementById('taskCommentInput');
    const text = inputEl ? inputEl.value.trim() : '';
    
    if (!text) return;
    
    const board = getCurrentBoard();
    if (!board) return;
    const col = board.columns.find(c => c.id === currentCommentTaskInfo.colId);
    if (!col) return;
    const task = col.tasks.find(t => t.id === currentCommentTaskInfo.taskId);
    if (!task) return;
    
    if (!task.comments) {
        task.comments = [];
    }
    
    task.comments.push({
        id: Date.now().toString(),
        text: text,
        createdAt: new Date().toISOString(),
        _syncUpdatedAt: Date.now()
    });
    
    saveBoardsToFirebase();
    renderBoard();
    
    inputEl.value = '';
    renderTaskCommentsList(task.comments);
};

// ==========================================
// Backup & Restore Logic
// ==========================================
window.renderBackupList = function() {
    const container = document.getElementById('backup-list-container');
    if (!container) return;

    const BACKUP_PREFIX = 'nippo_auto_backup_';
    const keys = Object.keys(localStorage)
        .filter(k => k.startsWith(BACKUP_PREFIX))
        .sort()
        .reverse(); // Newest first

    // タイムマシン履歴の存在チェック
    const HIST_PREFIX = 'nippo_history_backup_';
    const historySlots = [];
    for (let i = 1; i <= 3; i++) {
        const data = safeLocalStorageGetItem(HIST_PREFIX + i);
        if (data) {
            try {
                const parsed = JSON.parse(data);
                historySlots.push({ slot: i, timestamp: parsed.timestamp || '不明' });
            } catch(e) {}
        }
    }

    if (keys.length === 0 && historySlots.length === 0) {
        container.innerHTML = '<p style="color: #64748b; text-align: center; padding: 2rem;">この端末に残っているバックアップはありません。</p>';
        return;
    }

    // Build Layout Shell
    let html = `
    <div class="backup-layout">
        <div class="backup-sidebar" id="backup-sidebar-list">
    `;

    // タイムマシン履歴ボタン
    const historyLabels = { 1: '🕒 最新に戻す', 2: '🕒 1つ前に戻す', 3: '🕒 2つ前に戻す' };
    if (historySlots.length > 0) {
        historySlots.forEach(h => {
            html += `<button class="backup-date-btn backup-history-btn" onclick="selectHistoryBackup(${h.slot})" data-date="history-${h.slot}" title="${h.timestamp}">${historyLabels[h.slot]}</button>`;
        });
        // 日付バックアップとの区切り線
        if (keys.length > 0) {
            html += `<div style="border-top: 1px solid #e2e8f0; margin: 0.5rem 0;"></div>`;
        }
    }

    // 日付バックアップボタン（従来通り）
    keys.forEach(key => {
        const dateStr = key.replace(BACKUP_PREFIX, '');
        html += `<button class="backup-date-btn" onclick="selectBackupDate('${dateStr}')" data-date="${dateStr}">📅 ${dateStr}</button>`;
    });

    html += `
        </div>
        <div class="backup-detail-panel" id="backup-detail-panel">
            <p style="color: #94a3b8; text-align: center; padding: 2rem;">左側から日付を選択してください</p>
        </div>
    </div>
    `;
    
    container.innerHTML = html;

    // 最も新しい履歴があれば自動選択、なければ最新の日付バックアップを自動選択
    if (historySlots.length > 0) {
        selectHistoryBackup(1);
    } else if (keys.length > 0) {
        const newestDate = keys[0].replace(BACKUP_PREFIX, '');
        selectBackupDate(newestDate);
    }
};

// タイムマシン履歴選択
window.selectHistoryBackup = function(slot) {
    // Update active state in sidebar
    const buttons = document.querySelectorAll('.backup-date-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('data-date') === 'history-' + slot) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const panel = document.getElementById('backup-detail-panel');
    if (!panel) return;

    const HIST_PREFIX = 'nippo_history_backup_';
    const dataStr = safeLocalStorageGetItem(HIST_PREFIX + slot);

    if (!dataStr) {
        panel.innerHTML = '<p style="color: #ef4444; text-align: center; padding: 2rem;">データが見つかりません。</p>';
        return;
    }

    let dataObj = {};
    try {
        dataObj = JSON.parse(dataStr) || {};
    } catch(e) {}

    const historyLabels = { 1: '最新に戻す', 2: '1つ前に戻す', 3: '2つ前に戻す' };
    const label = historyLabels[slot] || '履歴 ' + slot;
    const timestamp = dataObj.timestamp || '不明';

    let detailHtml = `
    <div class="backup-detail-card">
        <h4 style="margin: 0 0 1.5rem 0; font-size: 1.25rem; color: #0f172a; display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-size: 1.5rem;">🕒</span> ${label}
        </h4>
        <p style="color: #64748b; margin-bottom: 1.5rem; font-size: 0.95rem;">
            入力や変更を行うたびに自動で保存されます。<br>
            誤って変更・削除してしまった場合は「🕒 1つ前に戻す」のご使用をおすすめします。<br><br>
            以下の項目から復元したいデータを選択し、「復元を実行する」ボタンを押してください。<br>
            ※復元を実行すると、現在のデータがこの時点の状態に上書きされます。
        </p>
        <div class="backup-checkbox-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-records1f-hist${slot}" value="records1f" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 1階プレス機
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-kenpin1f-hist${slot}" value="kenpin1f" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 1階検品機
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-records-hist${slot}" value="records" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 2階製造・日報
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-roll-hist${slot}" value="roll" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> ロール在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-sliver-hist${slot}" value="sliver" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> スライバー在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-hanapon-hist${slot}" value="hanapon" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 鼻ぽん在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-hanapon-box-hist${slot}" value="hanaponBox" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 鼻ぽん中箱在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-snowsprint-hist${slot}" value="snowsprint" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> スノースプリント
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-project-hist${slot}" value="project" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 進捗管理表
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-saidan-hist${slot}" value="saidan" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 裁断
            </label>
        </div>
        <div style="text-align: right;">
            <button onclick="restoreFromHistory(${slot})" style="background: #ef4444; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 6px rgba(239, 68, 68, 0.2);">
                選択した項目を復元する
            </button>
        </div>
    </div>
    `;

    panel.innerHTML = detailHtml;
};

// タイムマシン履歴からの復元
// Restore selected history data by merging backup-only values into current data.
window.restoreFromHistory = function(slot) {
    if (!canWriteAppData()) return;
    const dataStr = safeLocalStorageGetItem('nippo_history_backup_' + slot);
    if (!dataStr) return;

    let backupObj = {};
    try { backupObj = JSON.parse(dataStr) || {}; } catch (error) {
        alert('バックアップデータの読み込みに失敗しました');
        return;
    }

    const suffix = 'hist' + slot;
    const checks = [
        { id: 'chk-roll-' + suffix, key: 'roll', db: ROLL_DB_PATH },
        { id: 'chk-sliver-' + suffix, key: 'sliver', db: SLIVER_DB_PATH },
        { id: 'chk-hanapon-' + suffix, key: 'hanapon', db: HANAPON_DB_PATH },
        { id: 'chk-hanapon-box-' + suffix, key: 'hanaponBox', db: HANAPON_BOX_DB_PATH },
        { id: 'chk-snowsprint-' + suffix, key: 'snowsprint', db: SNOWSPRINT_DB_PATH },
        { id: 'chk-project-' + suffix, key: 'project', db: PROJECT_DB_PATH },
        { id: 'chk-records-' + suffix, key: 'records', db: DB_PATH },
        { id: 'chk-records-' + suffix, key: 'dailyNotes', db: NOTES_DB_PATH },
        { id: 'chk-records1f-' + suffix, key: 'records1f', db: SECRET_KEY + '/' + (isProduction ? '1f_nippo_records' : '1f_nippo_records_dev') },
        { id: 'chk-kenpin1f-' + suffix, key: 'kenpin1f', db: SECRET_KEY + '/' + (isProduction ? '1f_kenpin_records' : '1f_kenpin_records_dev') },
        { id: 'chk-saidan-' + suffix, key: 'saidan', db: SECRET_KEY + '/' + (isProduction ? 'saidan_records' : 'saidan_records_dev') }
    ];

    const toRestore = checks.filter(item => document.getElementById(item.id)?.checked);
    if (toRestore.length === 0) {
        alert('復元する項目を選択してください。');
        return;
    }

    const restorableItems = toRestore.filter(item => hasRestorableBackupValue(backupObj[item.key]));
    if (restorableItems.length === 0) {
        alert('選択した項目には復元できるバックアップデータがありません。');
        return;
    }

    if (!database) {
        alert('サーバー接続が初期化されていません。通信状態を確認してからもう一度お試しください。');
        return;
    }

    const label = slot === 1 ? '最新の状態' : '履歴 ' + slot;
    const itemsStr = restorableItems.map(item => {
        const checkbox = document.getElementById(item.id);
        return checkbox?.parentElement?.textContent?.trim() || item.key;
    }).join('、');
    const newline = String.fromCharCode(10);
    const message = 'バックアップ「' + label + '」を統合復元します。' + newline
        + '現在のデータは残し、バックアップにしかない記録を追加します。' + newline
        + '対象: ' + itemsStr;
    if (!confirm(message)) return;

    saveHistoryBackup();
    const promises = [];
    restorableItems.forEach(item => {
        try {
            const parsedBackupValue = JSON.parse(backupObj[item.key]);
            const backupValue = item.key === 'hanaponBox'
                ? normalizeHanaponBoxData(parsedBackupValue)
                : parsedBackupValue;
            promises.push(SharedSync.restoreSafely(database, item.db, backupValue));
        } catch (error) {
            console.error('Restore parse error for ' + item.key, error);
        }
    });

    if (promises.length === 0) {
        alert('復元できるバックアップデータがありません。');
        return;
    }

    Promise.all(promises).then(results => {
        if (results.some(result => result && result.committed === false)) throw new Error('app-version-stale');
        alert('バックアップデータを現在のデータに統合しました。');
        window.location.reload();
    }).catch(error => {
        alert('統合復元中にエラーが発生しました: ' + error.message);
    });
};

window.selectBackupDate = function(dateStr) {
    // Update active state in sidebar
    const buttons = document.querySelectorAll('.backup-date-btn');
    buttons.forEach(btn => {
        if (btn.getAttribute('data-date') === dateStr) {
            btn.classList.add('active');
        } else {
            btn.classList.remove('active');
        }
    });

    const panel = document.getElementById('backup-detail-panel');
    if (!panel) return;

    const BACKUP_PREFIX = 'nippo_auto_backup_';
    const key = BACKUP_PREFIX + dateStr;
    const dataStr = safeLocalStorageGetItem(key);
    
    if (!dataStr) {
        panel.innerHTML = '<p style="color: #ef4444; text-align: center; padding: 2rem;">データが見つかりません。</p>';
        return;
    }

    let dataObj = {};
    try {
        dataObj = JSON.parse(dataStr) || {};
    } catch(e) {}

    let detailHtml = `
    <div class="backup-detail-card">
        <h4 style="margin: 0 0 1.5rem 0; font-size: 1.25rem; color: #0f172a; display: flex; align-items: center; gap: 0.5rem;">
            <span style="font-size: 1.5rem;">📅</span> ${dateStr} のバックアップデータ
        </h4>
        <p style="color: #64748b; margin-bottom: 1.5rem; font-size: 0.95rem;">
            以下の項目から復元したいデータを選択し、「復元を実行する」ボタンを押してください。<br>
            ※復元を実行すると、現在のデータが ${dateStr} の時点の状態に上書きされます。
        </p>
        <div class="backup-checkbox-grid" style="display: grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 1rem; margin-bottom: 2rem;">
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-records1f-${dateStr}" value="records1f" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 1階プレス機
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-kenpin1f-${dateStr}" value="kenpin1f" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 1階検品機
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-records-${dateStr}" value="records" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 2階製造・日報
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-roll-${dateStr}" value="roll" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> ロール在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-sliver-${dateStr}" value="sliver" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> スライバー在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-hanapon-${dateStr}" value="hanapon" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 鼻ぽん在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-hanapon-box-${dateStr}" value="hanaponBox" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 鼻ぽん中箱在庫
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-snowsprint-${dateStr}" value="snowsprint" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> スノースプリント
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-project-${dateStr}" value="project" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 進捗管理表
            </label>
            <label style="display: flex; align-items: center; justify-content: flex-start; gap: 0.75rem; cursor: pointer; padding: 0.75rem 1rem; border: 1px solid #e2e8f0; border-radius: 8px; transition: background 0.2s; white-space: nowrap;">
                <input type="checkbox" id="chk-saidan-${dateStr}" value="saidan" style="width: 1.2rem; height: 1.2rem; margin: 0; padding: 0; flex-shrink: 0;"> 裁断
            </label>
        </div>
        <div style="text-align: right;">
            <button onclick="restoreFromBackup('${dateStr}')" style="background: #ef4444; color: white; border: none; padding: 0.8rem 1.5rem; border-radius: 8px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 6px rgba(239, 68, 68, 0.2);">
                選択した項目を復元する
            </button>
        </div>
    </div>
    `;

    panel.innerHTML = detailHtml;
};

window.restoreFromBackup = function(dateStr) {
    if (!canWriteAppData()) return;
    const dataStr = safeLocalStorageGetItem('nippo_auto_backup_' + dateStr);
    if (!dataStr) return;

    let backupObj = {};
    try { backupObj = JSON.parse(dataStr) || {}; } catch (error) {
        alert('バックアップデータの読み込みに失敗しました');
        return;
    }

    const checks = [
        { id: 'chk-roll-' + dateStr, key: 'roll', db: ROLL_DB_PATH },
        { id: 'chk-sliver-' + dateStr, key: 'sliver', db: SLIVER_DB_PATH },
        { id: 'chk-hanapon-' + dateStr, key: 'hanapon', db: HANAPON_DB_PATH },
        { id: 'chk-hanapon-box-' + dateStr, key: 'hanaponBox', db: HANAPON_BOX_DB_PATH },
        { id: 'chk-snowsprint-' + dateStr, key: 'snowsprint', db: SNOWSPRINT_DB_PATH },
        { id: 'chk-project-' + dateStr, key: 'project', db: PROJECT_DB_PATH },
        { id: 'chk-records-' + dateStr, key: 'records', db: DB_PATH },
        { id: 'chk-records-' + dateStr, key: 'dailyNotes', db: NOTES_DB_PATH },
        { id: 'chk-records1f-' + dateStr, key: 'records1f', db: SECRET_KEY + '/' + (isProduction ? '1f_nippo_records' : '1f_nippo_records_dev') },
        { id: 'chk-kenpin1f-' + dateStr, key: 'kenpin1f', db: SECRET_KEY + '/' + (isProduction ? '1f_kenpin_records' : '1f_kenpin_records_dev') },
        { id: 'chk-saidan-' + dateStr, key: 'saidan', db: SECRET_KEY + '/' + (isProduction ? 'saidan_records' : 'saidan_records_dev') }
    ];

    const toRestore = checks.filter(item => document.getElementById(item.id)?.checked);
    if (toRestore.length === 0) {
        alert('復元する項目を選択してください。');
        return;
    }

    const restorableItems = toRestore.filter(item => hasRestorableBackupValue(backupObj[item.key]));
    if (restorableItems.length === 0) {
        alert('選択した項目には復元できるバックアップデータがありません。');
        return;
    }

    if (!database) {
        alert('サーバー接続が初期化されていません。通信状態を確認してからもう一度お試しください。');
        return;
    }

    const itemsStr = restorableItems.map(item => {
        const checkbox = document.getElementById(item.id);
        return checkbox?.parentElement?.textContent?.trim() || item.key;
    }).join('、');
    const newline = String.fromCharCode(10);
    const message = '自動バックアップ ' + dateStr + 'を統合復元します。' + newline
        + '現在のデータは残し、バックアップにしかない記録を追加します。' + newline
        + '対象: ' + itemsStr;
    if (!confirm(message)) return;

    saveHistoryBackup();
    const promises = [];
    restorableItems.forEach(item => {
        try {
            const parsedBackupValue = JSON.parse(backupObj[item.key]);
            const backupValue = item.key === 'hanaponBox'
                ? normalizeHanaponBoxData(parsedBackupValue)
                : parsedBackupValue;
            promises.push(SharedSync.restoreSafely(database, item.db, backupValue));
        } catch (error) {
            console.error('Restore parse error for ' + item.key, error);
        }
    });

    if (promises.length === 0) {
        alert('復元できるバックアップデータがありません。');
        return;
    }

    Promise.all(promises).then(results => {
        if (results.some(result => result && result.committed === false)) throw new Error('app-version-stale');
        alert('バックアップデータを現在のデータに統合しました。');
        window.location.reload();
    }).catch(error => {
        alert('統合復元中にエラーが発生しました: ' + error.message);
    });
};

// Start the application after all scripts and modules are defined
if (window.SharedSync && typeof SharedSync.startVersionGuard === 'function') SharedSync.startVersionGuard();
startAppVersionGuard();
init();
