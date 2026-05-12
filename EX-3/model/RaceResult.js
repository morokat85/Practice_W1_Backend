import { Duration } from "./Duration.js";

/**
 * This class handle a single race time for a given particicpant and sport type
 */
export class RaceResult {

  /**
   * Participant ID
   * @type {string}
   */
  participantId;

  /**
   * Sport name
   * @type {string}
   */
  sport;

  /**
   * Race duration
   * @type {Duration}
   */
  duration;

  /**
   * Creates a RaceResult object
   * @param {string} participantId
   * @param {string} sport
   * @param {Duration} duration
   */
  constructor(participantId, sport, duration) {
    this.participantId = participantId;
    this.sport = sport;
    this.duration = duration;
  }
}