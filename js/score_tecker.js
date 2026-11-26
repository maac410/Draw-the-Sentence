import { point_button } from "./getElementByName";
import { players_names } from "./confirm_game";
import { current_score } from "./clicked_button";
export { current_player, scores };

let current_turn = 1;
let current_player_index = 0;
let current_player = players_names[0];

const scores = {};

function add_point() {
    scores[current_player] = (scores[current_player] || 0) + current_score;

    current_player_index = (current_player_index + 1) % players_names.length;
    current_player = players_names[current_player_index];

    if (current_player_index === 0) {
        current_turn++;
    }

    console.log(scores);
}

point_button.addEventListener("click", add_point);