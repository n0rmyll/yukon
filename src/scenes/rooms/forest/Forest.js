import RoomScene from "../RoomScene";

import { Animation, Zone, MoveTo, Button } from "@components/components";

/* START OF COMPILED CODE */

export default class Forest extends RoomScene {
  constructor() {
    super("Forest");

    /** @type {Phaser.GameObjects.Image[]} */
    this.sort;

    /** @type {Phaser.GameObjects.Sprite} */
    this.rock;

    /* START-USER-CTR-CODE */

    this.roomTriggers = {
      plaza: () => this.triggerRoom(300, 1240, 660),
      shack: () => this.triggerRoom(807, 500, 800),
      cove: () => this.triggerRoom(810, 254, 681),
      lake: () => this.triggerRoom(811, 254, 681)
    };

    /* END-USER-CTR-CODE */
  }

  /** @returns {void} */
  _preload() {
    this.load.pack("forest-pack", "assets/media/rooms/forest/forest-pack.json");
  }

  /** @returns {void} */
  _create() {
    // bg
    const bg = this.add.image(-24, -13, "forest", "bg");
    bg.setOrigin(0, 0);

    // rock0001
    const rock = this.add.sprite(254, 681, "forest", "rock0001");
    rock.setOrigin(0.6005747126436781, 0.7300884955752213);

    // tree
    const tree = this.add.image(-17, 272, "forest", "tree");
    tree.setOrigin(0, 0);

    // fg
    const fg = this.add.image(-1, 969, "forest", "fg");
    fg.setOrigin(0, 1);

    // middle
    const middle = this.add.image(781, 548, "forest", "middle");
    middle.setOrigin(0.5, 0.608540925266904);

    // stairs
    const stairs = this.add.image(1129, 302, "forest", "stairs");
    stairs.setOrigin(0, 0);

    // rail
    const rail = this.add.image(1441, 831, "forest", "rail");
    rail.setOrigin(0.5, 0.5885714285714285);

    // sign
    const sign = this.add.image(1317, 681, "forest", "sign");
    sign.setOrigin(0.4794520547945205, 0.9397590361445783);

    // zone
    const zone = this.add.rectangle(254, 681, 135, 160);
    zone.alpha = 0.5;
    zone.isFilled = true;
    zone.fillColor = 65280;

    // lists
    const sort = [sign, rail, middle, fg, tree, rock];

    // rock (components)
    const rockAnimation = new Animation(rock);
    rockAnimation.key = "rock";
    rockAnimation.end = 10;
    rockAnimation.repeat = 0;
    rockAnimation.autoPlay = false;
    rockAnimation.stopOnOut = false;

    // zone (components)
    const zoneZone = new Zone(zone);
    zoneZone.hoverCallback = () => this.onRockOver();

    const zone_doorMoveTo = new MoveTo(zone);

    this.sort = sort;
    this.rock = rock;

    this.events.emit("scene-awake");
  }
  create() {
    super.create();

    this.up = false;
  }

  /* START-USER-CODE */
  onRockOver() {
    this.rock.__Animation.play();
    console.log("Hovering over forest zone");
  }
  /* END-USER-CODE */
}

/* END OF COMPILED CODE */
