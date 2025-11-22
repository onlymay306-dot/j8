import { writable } from "svelte/store";

export let page = writable('home');

export function navigate(route) { page.set(route)}